"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { FoodQuality, FoodType, QuantityUnit, SourceType, Donation } from "@/lib/types";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useEffect } from "react";
import { format } from "date-fns";

const foodTypes: FoodType[] = ["cooked meals", "packaged goods", "raw ingredients", "beverages", "bakery"];
const quantityUnits: QuantityUnit[] = ["kg", "plates", "servings", "packets"];
const foodQualities: FoodQuality[] = ["excellent/fresh", "good", "average", "must be consumed soon"];
const sourceTypes: SourceType[] = ["hotel", "restaurant", "household", "event hall", "catering service"];

const donationFormSchema = z.object({
  foodType: z.enum(foodTypes),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1."),
  unit: z.enum(quantityUnits),
  quality: z.enum(foodQualities),
  sourceType: z.enum(sourceTypes),
  pickupAddress: z.string().min(1, "Pickup address is required."),
  preferredTime: z.string().min(1, "Preferred pickup time is required."),
  specialInstructions: z.string().optional(),
  image: z.any().optional(),
});

export type DonationFormValues = z.infer<typeof donationFormSchema>;

interface NewDonationDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (data: DonationFormValues) => void;
  donation: Donation | null;
}

export function NewDonationDialog({ isOpen, onOpenChange, onSave, donation }: NewDonationDialogProps) {
  const form = useForm<DonationFormValues>({
    resolver: zodResolver(donationFormSchema),
  });

  useEffect(() => {
    if (isOpen) {
      if (donation) {
        // Editing mode: populate form with donation data
        form.reset({
          foodType: donation.foodType,
          quantity: donation.quantity,
          unit: donation.unit,
          quality: donation.quality,
          sourceType: donation.sourceType,
          pickupAddress: donation.pickupAddress.street,
          // Format Date to 'yyyy-MM-ddTHH:mm'
          preferredTime: format(new Date(donation.preferredTime), "yyyy-MM-dd'T'HH:mm"),
          specialInstructions: donation.specialInstructions || "",
          image: undefined, // Image cannot be pre-filled
        });
      } else {
        // Creating mode: set defaults
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        const localISOString = now.toISOString().slice(0, 16);

        form.reset({
          foodType: "cooked meals",
          quantity: 1,
          unit: "plates",
          quality: "good",
          sourceType: "household",
          pickupAddress: "123 Main St, Anytown, 12345",
          preferredTime: localISOString,
          specialInstructions: "",
          image: undefined,
        });
      }
    }
  }, [isOpen, donation]);

  function onSubmit(data: DonationFormValues) {
    onSave(data);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-headline">{donation ? 'Edit Donation' : 'Post a New Donation'}</DialogTitle>
          <DialogDescription>
            {donation ? 'Update the details of your donation below.' : 'Fill out the details below to make your surplus food available for pickup.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="foodType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Food Type</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select a food type" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {foodTypes.map(type => <SelectItem key={type} value={type} className="capitalize">{type}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="quality"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Food Quality</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select the food's quality" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {foodQualities.map(q => <SelectItem key={q} value={q} className="capitalize">{q}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex gap-2">
                    <FormField
                        control={form.control}
                        name="quantity"
                        render={({ field }) => (
                        <FormItem className="flex-1">
                            <FormLabel>Quantity</FormLabel>
                            <FormControl><Input type="number" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="unit"
                        render={({ field }) => (
                        <FormItem className="w-1/3 self-end">
                             <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {quantityUnits.map(unit => <SelectItem key={unit} value={unit} className="capitalize">{unit}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </div>
                 <FormField
                    control={form.control}
                    name="sourceType"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Source Type</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select a source type" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {sourceTypes.map(type => <SelectItem key={type} value={type} className="capitalize">{type}</SelectItem>)}
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
              />
            </div>
            <FormField
              control={form.control}
              name="pickupAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pickup Address</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormDescription>This is auto-filled from your profile but can be edited.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="preferredTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferred Pickup Time</FormLabel>
                  <FormControl><Input type="datetime-local" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="specialInstructions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Special Instructions (Optional)</FormLabel>
                  <FormControl><Textarea placeholder="e.g. Ring bell for unit 5B" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Photo (Optional)</FormLabel>
                    <FormControl><Input type="file" accept="image/*" onChange={(e) => field.onChange(e.target.files)} /></FormControl>
                    <FormDescription>A photo helps collectors understand the donation. A new photo must be selected when editing.</FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
             />
            <DialogFooter>
              <Button type="submit">{donation ? 'Save Changes' : 'Submit Donation'}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
