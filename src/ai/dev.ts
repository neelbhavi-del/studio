import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-tour-details.ts';
import '@/ai/flows/generate-itinerary.ts';
import '@/ai/flows/search-flights.ts';