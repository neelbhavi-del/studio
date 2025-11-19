'use server';

/**
 * @fileOverview Summarizes tour details including highlights, inclusions, meeting point, languages, photos, and ratings.
 *
 * - summarizeTourDetails - A function that summarizes the tour details.
 * - SummarizeTourDetailsInput - The input type for the summarizeTourDetails function.
 * - SummarizeTourDetailsOutput - The return type for the summarizeTourDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTourDetailsInputSchema = z.object({
  highlights: z.string().describe('Highlights of the tour.'),
  inclusions: z.string().describe('Inclusions of the tour.'),
  meetingPoint: z.string().describe('Meeting point for the tour.'),
  languages: z.string().describe('Languages in which the tour is conducted.'),
  photos: z.string().describe('URLs of photos related to the tour.'),
  ratings: z.string().describe('Ratings and reviews for the tour.'),
});
export type SummarizeTourDetailsInput = z.infer<typeof SummarizeTourDetailsInputSchema>;

const SummarizeTourDetailsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the tour details.'),
});
export type SummarizeTourDetailsOutput = z.infer<typeof SummarizeTourDetailsOutputSchema>;

export async function summarizeTourDetails(input: SummarizeTourDetailsInput): Promise<SummarizeTourDetailsOutput> {
  return summarizeTourDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeTourDetailsPrompt',
  input: {schema: SummarizeTourDetailsInputSchema},
  output: {schema: SummarizeTourDetailsOutputSchema},
  prompt: `You are an expert travel assistant. Please provide a concise summary of the following tour details:\n\nHighlights: {{{highlights}}}\nInclusions: {{{inclusions}}}\nMeeting Point: {{{meetingPoint}}}\nLanguages: {{{languages}}}\nPhotos: {{{photos}}}\nRatings: {{{ratings}}}\n\nSummary: `,
});

const summarizeTourDetailsFlow = ai.defineFlow(
  {
    name: 'summarizeTourDetailsFlow',
    inputSchema: SummarizeTourDetailsInputSchema,
    outputSchema: SummarizeTourDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
