"use client";

import { useState } from "react";
import { DonationsTable } from "@/components/donor/donations-table";
import { NewDonationDialog, type DonationFormValues } from "@/components/donor/new-donation-dialog";
import { mockDonations, mockUsers } from "@/lib/data";
import type { Donation, DonationStatus } from "@/lib/types";

export default function DonorDashboard() {
  const [donations, setDonations] = useState<Donation[]>(mockDonations);
  const currentUser = mockUsers.find(u => u.role === 'donor');

  const handleAddDonation = (data: DonationFormValues) => {
    if (!currentUser) return;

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
  };

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">My Donations</h1>
        <div className="ml-auto flex items-center gap-2">
            <NewDonationDialog onAddDonation={handleAddDonation} />
        </div>
      </div>
      <div
        className="flex flex-1 items-start justify-center rounded-lg border border-dashed shadow-sm"
      >
        <DonationsTable donations={donations} />
      </div>
    </>
  );
}
