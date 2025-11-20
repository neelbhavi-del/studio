'use server';
/**
 * @fileOverview A flight search agent that finds and summarizes flight options.
 *
 * - searchFlights - A function that handles the flight search process.
 * - SearchFlightsInput - The input type for the searchFlights function.
 * - SearchFlightsOutput - The return type for the searchFlights function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// #################################################################################################
// Input and Output Schemas
// #################################################################################################

const SearchFlightsInputSchema = z.object({
  from: z.string().describe('The departure city or airport code (e.g., JFK).'),
  to: z.string().describe('The arrival city or airport code (e.g., LAX).'),
  departureDate: z.string().describe('The departure date in YYYY-MM-DD format.'),
  returnDate: z.string().optional().describe('The return date in YYYY-MM-DD format for round trips.'),
  passengers: z.number().int().min(1).describe('The number of passengers.'),
  flightClass: z.enum(['economy', 'premium', 'business', 'first']).describe('The desired flight class.'),
});
export type SearchFlightsInput = z.infer<typeof SearchFlightsInputSchema>;

const SearchFlightsOutputSchema = z.object({
  summary: z.string().describe('A friendly, human-readable summary of the best flight options found.'),
});
export type SearchFlightsOutput = z.infer<typeof SearchFlightsOutputSchema>;

// #################################################################################################
// Tool: Mock Flight Search
// #################################################################################################

const FlightSchema = z.object({
  airline: z.string(),
  flightNumber: z.string(),
  departureTime: z.string(),
  arrivalTime: z.string(),
  duration: z.string(),
  price: z.number(),
});

const FlightResultsSchema = z.array(FlightSchema);

const searchFlightsTool = ai.defineTool(
  {
    name: 'searchFlightsTool',
    description: 'Searches for available flights based on the provided criteria.',
    inputSchema: SearchFlightsInputSchema,
    outputSchema: FlightResultsSchema,
  },
  async (input) => {
    // This is a mock implementation. In a real application, you would
    // call a third-party flight booking API here.
    console.log('Searching for flights with input:', input);
    
    const airlines = ['JetBlue', 'United', 'Delta', 'American', 'SkyHigh'];
    const flights = Array.from({ length: 5 }).map((_, i) => {
        const departureHour = 6 + i * 2;
        const arrivalHour = departureHour + 5;
        return {
            airline: airlines[i % airlines.length],
            flightNumber: `F${Math.floor(100 + Math.random() * 900)}`,
            departureTime: `${String(departureHour).padStart(2, '0')}:30`,
            arrivalTime: `${String(arrivalHour).padStart(2, '0')}:00`,
            duration: '5h 30m',
            price: Math.floor(250 + Math.random() * 400) * input.passengers,
        };
    });

    return flights;
  }
);


// #################################################################################################
// Prompt and Flow Definition
// #################################################################################################

const flightSearchPrompt = ai.definePrompt({
  name: 'flightSearchPrompt',
  input: { schema: SearchFlightsInputSchema },
  output: { schema: SearchFlightsOutputSchema },
  tools: [searchFlightsTool],
  prompt: `You are a helpful flight booking assistant. A user wants to find flights. 
  
  Use the searchFlightsTool to find flights based on the user's request.
  
  Once you have the flight results, create a concise, easy-to-read summary. 
  Highlight the best option (e.g., cheapest or fastest). Do not just list the data.
  Present the information clearly to the user. All prices should be in USD.`,
});


const searchFlightsFlow = ai.defineFlow(
  {
    name: 'searchFlightsFlow',
    inputSchema: SearchFlightsInputSchema,
    outputSchema: SearchFlightsOutputSchema,
  },
  async (input) => {
    const { output } = await flightSearchPrompt(input);
    return output!;
  }
);


// #################################################################################################
// Exported Wrapper Function
// #################################################################################################

export async function searchFlights(input: SearchFlightsInput): Promise<SearchFlightsOutput> {
  return searchFlightsFlow(input);
}