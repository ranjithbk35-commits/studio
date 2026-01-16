"use client";

import { useState } from "react";
import { DonationsTable } from "@/components/donor/donations-table";
import { NewDonationDialog, type DonationFormValues } from "@/components/donor/new-donation-dialog";
import { mockDonations, mockUsers } from "@/lib/data";
import type { Donation } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { PlusCircle, List, Map as MapIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DonorMap } from "@/components/donor/donor-map";

export default function DonorDashboard() {
  const [donations, setDonations] = useState<Donation[]>(mockDonations);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDonation, setEditingDonation] = useState<Donation | null>(null);
  const currentUser = mockUsers.find(u => u.role === 'donor');
  const { toast } = useToast();

  const handleSaveDonation = (data: DonationFormValues) => {
    if (!currentUser) return;

    if (editingDonation) {
      // Editing existing donation
      const updatedDonation: Donation = {
        ...editingDonation,
        foodType: data.foodType,
        quantity: data.quantity,
        unit: data.unit,
        quality: data.quality,
        sourceType: data.sourceType,
        pickupAddress: {
          ...editingDonation.pickupAddress,
          street: data.pickupAddress, 
        },
        preferredTime: new Date(data.preferredTime),
        images: data.image && data.image.length > 0 ? [URL.createObjectURL(data.image[0])] : editingDonation.images,
        specialInstructions: data.specialInstructions,
        updatedAt: new Date(),
      };
      setDonations(donations.map(d => d.donationId === editingDonation.donationId ? updatedDonation : d));
      toast({
        title: "Donation Updated!",
        description: "Your donation details have been saved.",
      });
    } else {
      // Adding new donation
      const newDonation: Donation = {
        donationId: `don${Date.now()}`,
        donorId: currentUser.uid,
        foodType: data.foodType,
        quantity: data.quantity,
        unit: data.unit,
        quality: data.quality,
        sourceType: data.sourceType,
        pickupAddress: {
          ...currentUser.address,
          street: data.pickupAddress, 
        },
        preferredTime: new Date(data.preferredTime),
        status: "pending",
        collectorId: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        images: data.image && data.image.length > 0 ? [URL.createObjectURL(data.image[0])] : [],
        specialInstructions: data.specialInstructions,
      };
      setDonations(prevDonations => [newDonation, ...prevDonations]);
      toast({
        title: "Donation Submitted!",
        description: "Thank you for your generosity. Your donation is now pending.",
      });
    }

    setIsDialogOpen(false);
    setEditingDonation(null);
  };

  const handleEdit = (donation: Donation) => {
    setEditingDonation(donation);
    setIsDialogOpen(true);
  };

  const handleCancel = (donationId: string) => {
    setDonations(donations.map(d => d.donationId === donationId ? { ...d, status: 'cancelled', updatedAt: new Date() } : d));
    toast({
      variant: "destructive",
      title: "Donation Cancelled",
      description: "Your donation has been cancelled.",
    });
  };

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">My Donations</h1>
        <div className="ml-auto flex items-center gap-2">
            <Button size="sm" className="h-8 gap-1" onClick={() => { setEditingDonation(null); setIsDialogOpen(true); }}>
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    New Donation
                </span>
            </Button>
            <NewDonationDialog
                isOpen={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSave={handleSaveDonation}
                donation={editingDonation}
            />
        </div>
      </div>
      <Tabs defaultValue="list" className="flex-1 flex flex-col">
        <TabsList className="mb-4">
            <TabsTrigger value="list">
              <List className="mr-2 h-4 w-4"/>
              List
            </TabsTrigger>
            <TabsTrigger value="map">
              <MapIcon className="mr-2 h-4 w-4"/>
              Map
            </TabsTrigger>
        </TabsList>
        <TabsContent value="list" className="flex-1">
          <div
            className="flex flex-1 items-start justify-center rounded-lg border border-dashed shadow-sm h-full"
          >
            <DonationsTable donations={donations} onEdit={handleEdit} onCancel={handleCancel} />
          </div>
        </TabsContent>
        <TabsContent value="map" className="flex-1">
          <div className="rounded-lg border border-dashed shadow-sm h-full overflow-hidden">
             <DonorMap donations={donations} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
