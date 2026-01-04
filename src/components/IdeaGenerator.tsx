'use client';

import { useState } from 'react';
import type { IdeaInputs, ProjectIdea } from '@/lib/prompts';

interface IdeaGeneratorProps {
  onIdeasGenerated: (ideas: ProjectIdea[], inputs: IdeaInputs) => void;
}

export default function IdeaGenerator({ onIdeasGenerated }: IdeaGeneratorProps) {
  const [inputs, setInputs] = useState<IdeaInputs>({
    techStack: '',
    experienceLevel: 'beginner',
    hackathonDuration: '24h',
    theme: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'idea',
          data: inputs,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate ideas');
      }

      const { result } = await response.json();
      onIdeasGenerated(result, inputs);
    } catch (err: any) {
      setError(err.message || 'Failed to generate ideas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Generate Project Ideas</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tech Stack
          </label>
          <input
            type="text"
            value={inputs.techStack}
            onChange={(e) => setInputs({ ...inputs, techStack: e.target.value })}
            placeholder="e.g., React, Node.js, Python"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Experience Level
          </label>
          <select
            value={inputs.experienceLevel}
            onChange={(e) => setInputs({ ...inputs, experienceLevel: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            required
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Hackathon Duration
          </label>
          <select
            value={inputs.hackathonDuration}
            onChange={(e) => setInputs({ ...inputs, hackathonDuration: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            required
          >
            <option value="6h">6 hours</option>
            <option value="12h">12 hours</option>
            <option value="24h">24 hours</option>
            <option value="36h">36 hours</option>
            <option value="48h">48 hours</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Theme (Optional)
          </label>
          <input
            type="text"
            value={inputs.theme}
            onChange={(e) => setInputs({ ...inputs, theme: e.target.value })}
            placeholder="e.g., AI, Sustainability, Education"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Generating Ideas...' : 'Generate Ideas'}
        </button>
      </form>
    </div>
  );
}

