'use server';

/**
 * @fileOverview An AI-powered tool that intelligently schedules donation pickups based on collector availability, location, and food perishability.
 *
 * - schedulePickup - A function that handles the pickup scheduling process.
 * - SchedulePickupInput - The input type for the schedulePickup function.
 * - SchedulePickupOutput - The return type for the schedulePickup function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SchedulePickupInputSchema = z.object({
  donationDetails: z.object({
    donationId: z.string().describe('The ID of the donation.'),
    foodType: z.string().describe('The type of food being donated.'),
    quantity: z.number().describe('The quantity of food being donated.'),
    unit: z.string().describe('The unit of measurement for the quantity.'),
    quality: z.string().describe('The quality of the food (e.g., excellent, good, average).'),
    sourceType: z.string().describe('The source of the donation (e.g., hotel, restaurant, household).'),
    pickupAddress: z.object({
      street: z.string().describe('The street address for pickup.'),
      city: z.string().describe('The city for pickup.'),
      coordinates: z.object({
        lat: z.number().describe('The latitude of the pickup location.'),
        lng: z.number().describe('The longitude of the pickup location.'),
      }).describe('The coordinates of the pickup location.'),
    }).describe('The pickup address.'),
    preferredTime: z.string().describe('The preferred pickup time as an ISO string.'),
  }).describe('Details about the donation.'),
  collectorAvailability: z.array(z.object({
    collectorId: z.string().describe('The ID of the collector.'),
    availableTimes: z.array(z.string()).describe('The available pickup times for the collector as an array of ISO strings.'),
    currentLocation: z.object({
      lat: z.number().describe('The latitude of the collector location.'),
      lng: z.number().describe('The longitude of the collector location.'),
    }).describe('The current location of the collector.'),
  })).describe('An array of collector availability information.'),
});
export type SchedulePickupInput = z.infer<typeof SchedulePickupInputSchema>;

const SchedulePickupOutputSchema = z.object({
  scheduledPickup: z.object({
    collectorId: z.string().describe('The ID of the assigned collector.'),
    pickupTime: z.string().describe('The scheduled pickup time as an ISO string.'),
  }).describe('The details of the scheduled pickup, including the assigned collector and pickup time.'),
  reason: z.string().optional().describe('The reason for selecting specific collector and pickup time.'),
});
export type SchedulePickupOutput = z.infer<typeof SchedulePickupOutputSchema>;

export async function schedulePickup(input: SchedulePickupInput): Promise<SchedulePickupOutput> {
  return schedulePickupFlow(input);
}

const prompt = ai.definePrompt({
  name: 'schedulePickupPrompt',
  input: {schema: SchedulePickupInputSchema},
  output: {schema: SchedulePickupOutputSchema},
  prompt: `You are an AI assistant designed to schedule food donation pickups efficiently.

Given the following donation details and collector availability, determine the optimal collector and pickup time to minimize food waste and transportation costs.

Donation Details:
Food Type: {{{donationDetails.foodType}}}
Quantity: {{{donationDetails.quantity}}} {{{donationDetails.unit}}}
Quality: {{{donationDetails.quality}}}
Source Type: {{{donationDetails.sourceType}}}
Pickup Address: {{{donationDetails.pickupAddress.street}}}, {{{donationDetails.pickupAddress.city}}}
Preferred Time: {{{donationDetails.preferredTime}}}

Collector Availability:
{{#each collectorAvailability}}
Collector ID: {{{collectorId}}}
Available Times: {{#each availableTimes}}{{{this}}}, {{/each}}
Current Location: {{{currentLocation.lat}}}, {{{currentLocation.lng}}}
{{/each}}

Considerations:
- Prioritize collectors who are closest to the donation location.
- Schedule pickups as close to the preferred time as possible.
- Factor in the food quality; schedule pickups for food with lower quality sooner.
- Explain the reasons for selecting specific collector and time.

Output:
Provide the collector ID and pickup time for the scheduled pickup, as well as reason for the scheduling choice. The pickupTime should be selected from one of the availableTimes of the collector.

{{donationDetails}}
{{collectorAvailability}}`,
});

const schedulePickupFlow = ai.defineFlow(
  {
    name: 'schedulePickupFlow',
    inputSchema: SchedulePickupInputSchema,
    outputSchema: SchedulePickupOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
