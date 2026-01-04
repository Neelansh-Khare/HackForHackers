'use client';

import { useState } from 'react';
import type { ProjectIdea, ExecutionPlan } from '@/lib/prompts';

interface ExecutionPlannerProps {
  idea: ProjectIdea;
  duration: string;
  onPlanGenerated: (plan: ExecutionPlan) => void;
}

export default function ExecutionPlanner({
  idea,
  duration,
  onPlanGenerated,
}: ExecutionPlannerProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'plan',
          data: { idea, duration },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate execution plan');
      }

      const { result } = await response.json();
      onPlanGenerated(result);
    } catch (err: any) {
      setError(err.message || 'Failed to generate execution plan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Execution Plan</h2>
      
      <div className="mb-6 p-4 bg-gray-50 rounded-md">
        <h3 className="font-semibold text-gray-800 mb-2">{idea.title}</h3>
        <p className="text-sm text-gray-600">{idea.problemStatement}</p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm">
          {error}
        </div>
      )}

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? 'Generating Plan...' : 'Generate Execution Plan'}
      </button>
    </div>
  );
}

