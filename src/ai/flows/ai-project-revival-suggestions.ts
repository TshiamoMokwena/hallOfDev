'use server';
/**
 * @fileOverview A Genkit flow for generating intelligent suggestions to revive dormant projects.
 *
 * - aiProjectRevivalSuggestions - A function that provides AI-powered ideas and next steps to 'resurrect' projects.
 * - ProjectRevivalInput - The input type for the aiProjectRevivalSuggestions function.
 * - ProjectRevivalOutput - The return type for the aiProjectRevivalSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectRevivalInputSchema = z.object({
  projectName: z.string().describe('The name of the project.'),
  projectDescription: z
    .string()
    .describe('A detailed description of the project, including its original goals and current state.'),
  projectStatus: z
    .string()
    .describe('The current status of the project (e.g., "dormant", "stalled", "partially completed", "abandoned").'),
  githubRepoUrl: z.string().optional().describe('Optional: The GitHub repository URL for the project.'),
  tags: z.array(z.string()).optional().describe('Optional: A list of technologies, keywords, or categories associated with the project.'),
  lastCommitDate: z.string().optional().describe('Optional: The date of the last commit or activity on the project, indicating its dormancy.'),
});
export type ProjectRevivalInput = z.infer<typeof ProjectRevivalInputSchema>;

const ProjectRevivalOutputSchema = z.object({
  revivalSuggestions: z.array(
    z.object({
      title: z.string().describe('A concise title for the suggestion.'),
      description: z.string().describe('Detailed steps, ideas, or insights for implementing the suggestion.'),
      category: z
        .enum([
          'Technical Debt',
          'Feature Idea',
          'Refactoring',
          'Re-scoping',
          'Marketing/Showcasing',
          'Community Building',
          'Learning/Skill Development',
          'Other',
        ])
        .describe('The category of the suggestion, guiding the type of action required.'),
    })
  ).describe('A list of actionable suggestions to revive the project.'),
});
export type ProjectRevivalOutput = z.infer<typeof ProjectRevivalOutputSchema>;

export async function aiProjectRevivalSuggestions(
  input: ProjectRevivalInput
): Promise<ProjectRevivalOutput> {
  return projectRevivalFlow(input);
}

const prompt = ai.definePrompt({
  name: 'projectRevivalPrompt',
  input: {schema: ProjectRevivalInputSchema},
  output: {schema: ProjectRevivalOutputSchema},
  prompt: `You are an expert project revival consultant. Your goal is to provide intelligent, actionable, and fresh ideas to help a developer 'resurrect' or complete their dormant projects.

Analyze the following project details:

Project Name: {{{projectName}}}
Project Description: {{{projectDescription}}}
Project Status: {{{projectStatus}}}
{{#if githubRepoUrl}}GitHub Repository: {{{githubRepoUrl}}}{{/if}}
{{#if tags}}Tags: {{#each tags}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{/if}}
{{#if lastCommitDate}}Last Activity: {{{lastCommitDate}}}{{/if}}

Based on this information, generate 3-5 distinct and specific suggestions. Each suggestion should include a title, a detailed description of how to implement it, and categorize it appropriately.

Consider different angles such as:
-   Technical improvements (refactoring, upgrading dependencies)
-   Adding new, small, impactful features
-   Re-scoping the project to a more manageable size
-   Marketing or showcasing the existing work
-   Building a small community around it
-   Using it as a learning opportunity for a new technology
-   Identifying and resolving initial blockers.

Ensure the suggestions are practical and motivating.`,
});

const projectRevivalFlow = ai.defineFlow(
  {
    name: 'projectRevivalFlow',
    inputSchema: ProjectRevivalInputSchema,
    outputSchema: ProjectRevivalOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate project revival suggestions.');
    }
    return output;
  }
);
