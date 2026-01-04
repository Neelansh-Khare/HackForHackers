'use client';

import { useState } from 'react';
import IdeaGenerator from '@/components/IdeaGenerator';
import ExecutionPlanner from '@/components/ExecutionPlanner';
import DemoScript from '@/components/DemoScript';
import SubmissionWriter from '@/components/SubmissionWriter';
import type {
  ProjectIdea,
  ExecutionPlan,
  DemoScript as DemoScriptType,
  SubmissionContent,
  IdeaInputs,
} from '@/lib/prompts';

type Step = 'idea' | 'plan' | 'demo' | 'submission';

export default function Home() {
  const [step, setStep] = useState<Step>('idea');
  const [ideaInputs, setIdeaInputs] = useState<IdeaInputs | null>(null);
  const [selectedIdea, setSelectedIdea] = useState<ProjectIdea | null>(null);
  const [executionPlan, setExecutionPlan] = useState<ExecutionPlan | null>(null);
  const [demoScript, setDemoScript] = useState<DemoScriptType | null>(null);
  const [submission, setSubmission] = useState<SubmissionContent | null>(null);
  const [ideas, setIdeas] = useState<ProjectIdea[]>([]);

  const handleIdeasGenerated = (generatedIdeas: ProjectIdea[], inputs: IdeaInputs) => {
    setIdeas(generatedIdeas);
    setIdeaInputs(inputs);
  };

  const handleIdeaSelect = (idea: ProjectIdea) => {
    setSelectedIdea(idea);
    setStep('plan');
  };

  const handlePlanGenerated = (plan: ExecutionPlan) => {
    setExecutionPlan(plan);
    setStep('demo');
  };

  const handleDemoGenerated = (script: DemoScriptType) => {
    setDemoScript(script);
    setStep('submission');
  };

  const handleSubmissionGenerated = (sub: SubmissionContent) => {
    setSubmission(sub);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">HackerOS</h1>
          <p className="text-lg text-gray-600">
            An AI co-pilot that helps hackers ideate, plan, and finish hackathon projects end-to-end
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {(['idea', 'plan', 'demo', 'submission'] as Step[]).map((s, idx) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step === s
                      ? 'bg-primary-600 text-white'
                      : ['idea', 'plan', 'demo', 'submission'].indexOf(step) > idx
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {idx + 1}
                </div>
                {idx < 3 && (
                  <div
                    className={`w-16 h-1 ${
                      ['idea', 'plan', 'demo', 'submission'].indexOf(step) > idx
                        ? 'bg-green-500'
                        : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="mb-8">
          {step === 'idea' && (
            <div className="space-y-6">
              <IdeaGenerator onIdeasGenerated={handleIdeasGenerated} />
              
              {ideas.length > 0 && (
                <div className="w-full max-w-2xl mx-auto mt-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">Select an Idea</h3>
                  <div className="space-y-4">
                    {ideas.map((idea, idx) => (
                      <div
                        key={idx}
                        className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-primary-500"
                        onClick={() => handleIdeaSelect(idea)}
                      >
                        <h4 className="text-lg font-bold text-gray-900 mb-2">{idea.title}</h4>
                        <p className="text-sm text-gray-600 mb-3">
                          <span className="font-semibold">Problem:</span> {idea.problemStatement}
                        </p>
                        <p className="text-sm text-gray-600 mb-3">
                          <span className="font-semibold">Solution:</span> {idea.proposedSolution}
                        </p>
                        <p className="text-sm text-gray-500">{idea.whyItFits}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 'plan' && selectedIdea && ideaInputs && (
            <div className="space-y-6">
              <ExecutionPlanner
                idea={selectedIdea}
                duration={ideaInputs.hackathonDuration}
                onPlanGenerated={handlePlanGenerated}
              />
              
              {executionPlan && (
                <div className="w-full max-w-2xl mx-auto mt-6 p-6 bg-white rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">Generated Plan</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Architecture</h4>
                      <p className="text-gray-700">{executionPlan.architecture}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Tasks</h4>
                      <ul className="space-y-2">
                        {executionPlan.tasks.map((task, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="mr-2">•</span>
                            <div className="flex-1">
                              <span className="text-gray-700">{task.task}</span>
                              <span className="ml-2 text-sm text-gray-500">
                                ({task.estimatedTime}, {task.priority})
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Critical Path</h4>
                      <p className="text-gray-700">{executionPlan.criticalPath.join(' → ')}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 'demo' && selectedIdea && executionPlan && ideaInputs && (
            <DemoScript
              idea={selectedIdea}
              plan={executionPlan}
              duration={ideaInputs.hackathonDuration}
              onScriptGenerated={handleDemoGenerated}
            />
          )}

          {step === 'submission' && selectedIdea && executionPlan && ideaInputs && (
            <SubmissionWriter
              idea={selectedIdea}
              plan={executionPlan}
              techStack={ideaInputs.techStack}
              onSubmissionGenerated={handleSubmissionGenerated}
            />
          )}
        </div>

        {/* Navigation */}
        {step !== 'idea' && (
          <div className="text-center">
            <button
              onClick={() => {
                if (step === 'plan') setStep('idea');
                else if (step === 'demo') setStep('plan');
                else if (step === 'submission') setStep('demo');
              }}
              className="px-6 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
            >
              ← Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

