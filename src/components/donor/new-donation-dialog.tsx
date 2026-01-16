"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import { useToast } from "@/hooks/use-toast";
import type { FoodQuality, FoodType, QuantityUnit, SourceType } from "@/lib/types";
import { PlusCircle } from "lucide-react";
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
import { useState, useEffect } from "react";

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
  onAddDonation: (data: DonationFormValues) => void;
}

export function NewDonationDialog({ onAddDonation }: NewDonationDialogProps) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  const form = useForm<DonationFormValues>({
    resolver: zodResolver(donationFormSchema),
    defaultValues: {
      foodType: "cooked meals",
      quantity: 1,
      unit: "plates",
      quality: "good",
      sourceType: "household",
      pickupAddress: "123 Main St, Anytown, 12345",
      preferredTime: "",
      specialInstructions: "",
      image: undefined,
    },
  });

  useEffect(() => {
    // Set the preferredTime to the user's current local time only on the client
    if (open) {
      const now = new Date();
      now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
      const localISOString = now.toISOString().slice(0, 16);
      form.setValue('preferredTime', localISOString);
    }
  }, [open, form]);

  function onSubmit(data: DonationFormValues) {
    onAddDonation(data);
    toast({
      title: "Donation Submitted!",
      description: "Thank you for your generosity. Your donation is now pending.",
    });
    setOpen(false);
    form.reset();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="h-8 gap-1">
          <PlusCircle className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            New Donation
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-headline">Post a New Donation</DialogTitle>
          <DialogDescription>
            Fill out the details below to make your surplus food available for pickup.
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
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                             <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                    <FormDescription>A photo helps collectors understand the donation.</FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
             />
            <DialogFooter>
              <Button type="submit">Submit Donation</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
