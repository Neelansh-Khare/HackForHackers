export interface IdeaInputs {
  techStack: string;
  experienceLevel: string;
  hackathonDuration: string;
  theme?: string;
}

export interface ProjectIdea {
  title: string;
  problemStatement: string;
  proposedSolution: string;
  whyItFits: string;
}

export interface ExecutionPlan {
  architecture: string;
  tasks: Array<{
    task: string;
    estimatedTime: string;
    priority: 'critical' | 'high' | 'medium' | 'low';
  }>;
  criticalPath: string[];
}

export interface DemoScript {
  introduction: string;
  problemExplanation: string;
  solutionWalkthrough: string;
  techStackExplanation: string;
  closingStatement: string;
}

export interface SubmissionContent {
  readme: string;
  devpostDescription: string;
  techStack: string[];
  learningOutcomes: string[];
}

export function generateIdeaPrompt(inputs: IdeaInputs): string {
  return `You are an expert hackathon advisor helping hackers generate winning project ideas.

Generate 3-5 hackathon project ideas based on the following inputs:
- Tech Stack: ${inputs.techStack}
- Experience Level: ${inputs.experienceLevel}
- Hackathon Duration: ${inputs.hackathonDuration}
${inputs.theme ? `- Theme: ${inputs.theme}` : ''}

For each idea, provide:
1. **Title**: A catchy, descriptive project name
2. **Problem Statement**: A clear problem this project solves (2-3 sentences)
3. **Proposed Solution**: How the project addresses the problem (3-4 sentences)
4. **Why It Fits**: Why this is perfect for a hackathon (2-3 sentences)

Format your response as a JSON array with this structure:
[
  {
    "title": "Project Title",
    "problemStatement": "Problem description...",
    "proposedSolution": "Solution description...",
    "whyItFits": "Why it fits hackathon..."
  }
]

Make sure each idea is:
- Realistically achievable within the given time constraint
- Appropriate for the experience level
- Uses the specified tech stack
- Has clear hackathon appeal and demo potential
- Solves a real problem or creates real value

Return ONLY valid JSON, no markdown formatting or additional text.`;
}

export function generateExecutionPlanPrompt(idea: ProjectIdea, duration: string): string {
  return `You are a technical project planner helping break down a hackathon project into actionable tasks.

Project Idea:
- Title: ${idea.title}
- Problem: ${idea.problemStatement}
- Solution: ${idea.proposedSolution}
- Available Time: ${duration}

Create a detailed execution plan with:
1. **High-level Architecture**: A brief overview of the system architecture (3-4 sentences)
2. **Task Checklist**: A list of specific, actionable tasks with:
   - Task description
   - Estimated time (realistic for the duration)
   - Priority level (critical, high, medium, low)
3. **Critical Path**: The sequence of tasks that must be completed in order and are most time-sensitive

Format your response as JSON:
{
  "architecture": "Architecture description...",
  "tasks": [
    {
      "task": "Task description",
      "estimatedTime": "X hours",
      "priority": "critical"
    }
  ],
  "criticalPath": ["Task 1", "Task 2", "Task 3"]
}

Ensure:
- Tasks are specific and actionable
- Time estimates are realistic and sum to less than the available duration
- Critical path identifies the most important sequential tasks
- Tasks are ordered logically

Return ONLY valid JSON, no markdown formatting or additional text.`;
}

export function generateDemoScriptPrompt(
  idea: ProjectIdea,
  plan: ExecutionPlan,
  duration: string
): string {
  return `You are a hackathon demo expert. Create a polished 2-minute demo script for MLH judging.

Project Details:
- Title: ${idea.title}
- Problem: ${idea.problemStatement}
- Solution: ${idea.proposedSolution}
- Architecture: ${plan.architecture}
- Hackathon Duration: ${duration}

Create a demo script that:
1. Opens with a strong introduction (15-20 seconds)
2. Clearly explains the problem (20-25 seconds)
3. Walks through the solution with key features (60-70 seconds)
4. Mentions the tech stack briefly (10-15 seconds)
5. Closes with impact/next steps (10-15 seconds)

Total duration: ~120 seconds (2 minutes)

Format your response as JSON:
{
  "introduction": "Opening lines...",
  "problemExplanation": "Problem description...",
  "solutionWalkthrough": "Solution walkthrough...",
  "techStackExplanation": "Tech stack mention...",
  "closingStatement": "Closing lines..."
}

Make it:
- Engaging and confident
- Clear and easy to follow
- Highlights the most impressive features
- Aligned with MLH judging criteria (completion, originality, design, learning, technology)
- Natural-sounding when spoken aloud

Return ONLY valid JSON, no markdown formatting or additional text.`;
}

export function generateSubmissionPrompt(
  idea: ProjectIdea,
  plan: ExecutionPlan,
  techStack: string
): string {
  return `You are a hackathon submission expert. Generate professional README and Devpost content.

Project Details:
- Title: ${idea.title}
- Problem: ${idea.problemStatement}
- Solution: ${idea.proposedSolution}
- Architecture: ${plan.architecture}
- Tech Stack: ${techStack}

Generate:
1. **README.md**: A complete, professional README with:
   - Project title and tagline
   - Problem statement
   - Solution overview
   - Features
   - Tech stack
   - Setup instructions
   - Usage
   - Future improvements
   - Team/credits

2. **Devpost Description**: A compelling submission description (300-500 words) that:
   - Explains what you built
   - Highlights key features
   - Shows hackathon relevance
   - Mentions challenges overcome
   - Describes learning outcomes

3. **Tech Stack List**: Array of technologies used

4. **Learning Outcomes**: Array of key learnings from the project

Format your response as JSON:
{
  "readme": "# Project Title\\n\\nFull README content in markdown...",
  "devpostDescription": "Full Devpost description text...",
  "techStack": ["Technology 1", "Technology 2"],
  "learningOutcomes": ["Learning 1", "Learning 2"]
}

Make it:
- Professional and polished
- Complete and ready to use
- Highlights hackathon achievements
- Clear and well-structured

Return ONLY valid JSON, no markdown formatting or additional text.`;
}

