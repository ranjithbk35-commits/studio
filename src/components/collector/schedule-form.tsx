"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { schedulePickup, type SchedulePickupOutput } from "@/ai/flows/automated-pickup-scheduling"
import { Wand2 } from "lucide-react"
import { useAuth, useCollection, useDoc } from "@/firebase"
import { useMemoFirebase } from "@/hooks/use-memo-firebase"
import { collection, doc, query, where, Timestamp } from "firebase/firestore"
import { Donation, User } from "@/lib/types"

const formSchema = z.object({
  donationId: z.string().min(1, "Please select a donation."),
})

export function ScheduleForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<SchedulePickupOutput | null>(null)
  const { firestore } = useAuth();

  const donationsQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, "donations"), where("status", "==", "pending")) : null),
    [firestore]
  );
  const { data: donations } = useCollection<Donation>(donationsQuery);

  const collectorsQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, "users"), where("role", "==", "collector")) : null),
    [firestore]
  );
  const { data: collectors } = useCollection<User>(collectorsQuery);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const { data: selectedDonationForUser } = useDoc<User>(
    useMemoFirebase(() => {
        const selectedDonation = donations?.find(d => d.id === form.watch("donationId"))
        if (!firestore || !selectedDonation) return null
        return doc(firestore, 'users', selectedDonation.donorId)
    }, [firestore, donations, form.watch("donationId")])
  )


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    setResult(null)

    const selectedDonation = donations?.find(d => d.id === values.donationId);
    if (!selectedDonation || !collectors || !selectedDonationForUser) return;
    
    const preferredTime = selectedDonation.preferredTime instanceof Timestamp 
        ? selectedDonation.preferredTime.toDate() 
        : new Date(selectedDonation.preferredTime as string);

    const input = {
        donationDetails: {
            donationId: selectedDonation.id!,
            foodType: selectedDonation.foodType,
            quantity: selectedDonation.quantity,
            unit: selectedDonation.unit,
            quality: selectedDonation.quality,
            sourceType: selectedDonation.sourceType,
            pickupAddress: {
                street: selectedDonation.pickupAddress.street,
                city: selectedDonation.pickupAddress.city,
                coordinates: selectedDonation.pickupAddress.coordinates,
            },
            preferredTime: preferredTime.toISOString(),
        },
        collectorAvailability: collectors.map(c => ({
            collectorId: c.uid,
            availableTimes: [
                new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(),
                new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
                new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
            ],
            currentLocation: c.address.coordinates,
        }))
    }

    try {
      const scheduleResult = await schedulePickup(input)
      setResult(scheduleResult)
    } catch (error) {
      console.error(error)
      // Handle error, e.g., show a toast message
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="font-headline">Find Optimal Pickup</CardTitle>
                <CardDescription>
                    Select a pending donation and our AI will suggest the best collector and time for the pickup.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="donationId"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Pending Donation</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a donation to schedule" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {donations?.map(d => (
                                            <SelectItem key={d.id} value={d.id!}>
                                                {d.quantity} {d.unit} of {d.foodType} from {d.pickupAddress.street}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" disabled={isSubmitting}>
                            <Wand2 className="mr-2 h-4 w-4" />
                            {isSubmitting ? "Optimizing..." : "Find Pickup"}
                        </Button>
                    </form>
                </Form>

                {result && (
                <Card className="mt-8">
                    <CardHeader>
                    <CardTitle className="font-headline">Scheduling Suggestion</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                    <div>
                        <h4 className="font-semibold">Assigned Collector:</h4>
                        <p className="text-muted-foreground">{collectors?.find(u=>u.uid === result.scheduledPickup.collectorId)?.fullName || result.scheduledPickup.collectorId}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold">Scheduled Time:</h4>
                        <p className="text-muted-foreground">{new Date(result.scheduledPickup.pickupTime).toLocaleString()}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold">Reasoning:</h4>
                        <p className="text-muted-foreground">{result.reason}</p>
                    </div>
                    </CardContent>
                </Card>
                )}
            </CardContent>
        </Card>
    </div>
  )
}
