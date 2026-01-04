import { NextRequest, NextResponse } from 'next/server';
import { generateText } from '@/lib/geminiClient';
import {
  generateIdeaPrompt,
  generateExecutionPlanPrompt,
  generateDemoScriptPrompt,
  generateSubmissionPrompt,
  type IdeaInputs,
  type ProjectIdea,
  type ExecutionPlan,
} from '@/lib/prompts';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY is not configured' },
        { status: 500 }
      );
    }

    let result: any;

    switch (type) {
      case 'idea': {
        const prompt = generateIdeaPrompt(data as IdeaInputs);
        const response = await generateText('gemini-1.5-flash', prompt);
        // Parse JSON from response
        const jsonMatch = response.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          result = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('Failed to parse ideas from response');
        }
        break;
      }

      case 'plan': {
        const { idea, duration } = data;
        const prompt = generateExecutionPlanPrompt(idea, duration);
        const response = await generateText('gemini-1.5-flash', prompt);
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          result = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('Failed to parse plan from response');
        }
        break;
      }

      case 'demo': {
        const { idea, plan, duration } = data;
        const prompt = generateDemoScriptPrompt(idea, plan, duration);
        const response = await generateText('gemini-1.5-pro', prompt);
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          result = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('Failed to parse demo script from response');
        }
        break;
      }

      case 'submission': {
        const { idea, plan, techStack } = data;
        const prompt = generateSubmissionPrompt(idea, plan, techStack);
        const response = await generateText('gemini-1.5-pro', prompt);
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          result = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('Failed to parse submission from response');
        }
        break;
      }

      default:
        return NextResponse.json(
          { error: 'Invalid generation type' },
          { status: 400 }
        );
    }

    return NextResponse.json({ result });
  } catch (error: any) {
    console.error('Generation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate content' },
      { status: 500 }
    );
  }
}

