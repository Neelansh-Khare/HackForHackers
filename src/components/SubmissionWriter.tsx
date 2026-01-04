'use client';

import { useState } from 'react';
import type { ProjectIdea, ExecutionPlan, SubmissionContent } from '@/lib/prompts';
import { exportToFile } from '@/lib/exporter';

interface SubmissionWriterProps {
  idea: ProjectIdea;
  plan: ExecutionPlan;
  techStack: string;
  onSubmissionGenerated: (submission: SubmissionContent) => void;
}

export default function SubmissionWriter({
  idea,
  plan,
  techStack,
  onSubmissionGenerated,
}: SubmissionWriterProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<SubmissionContent | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'submission',
          data: { idea, plan, techStack },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate submission');
      }

      const { result } = await response.json();
      setSubmission(result);
      onSubmissionGenerated(result);
    } catch (err: any) {
      setError(err.message || 'Failed to generate submission');
    } finally {
      setLoading(false);
    }
  };

  const handleExportREADME = () => {
    if (!submission) return;
    exportToFile('README.md', submission.readme);
  };

  const handleExportDevpost = () => {
    if (!submission) return;
    exportToFile('devpost.md', submission.devpostDescription);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Submission Writer</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm">
          {error}
        </div>
      )}

      {!submission ? (
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Generating Submission...' : 'Generate Submission Content'}
        </button>
      ) : (
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">README.md</h3>
            <div className="bg-gray-50 p-4 rounded-md max-h-64 overflow-y-auto">
              <pre className="text-sm text-gray-700 whitespace-pre-wrap">{submission.readme}</pre>
            </div>
            <button
              onClick={handleExportREADME}
              className="mt-2 w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
            >
              Export README.md
            </button>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Devpost Description</h3>
            <div className="bg-gray-50 p-4 rounded-md max-h-64 overflow-y-auto">
              <p className="text-sm text-gray-700">{submission.devpostDescription}</p>
            </div>
            <button
              onClick={handleExportDevpost}
              className="mt-2 w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
            >
              Export Devpost Description
            </button>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {submission.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Learning Outcomes</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {submission.learningOutcomes.map((outcome, idx) => (
                <li key={idx}>{outcome}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

