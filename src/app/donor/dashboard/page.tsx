"use client";

import { useState } from "react";
import { DonationsTable } from "@/components/donor/donations-table";
import { NewDonationDialog, type DonationFormValues } from "@/components/donor/new-donation-dialog";
import type { Donation, User } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { PlusCircle, List, Map as MapIcon, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DonorMap } from "@/components/donor/donor-map";
import { useAuth, useCollection } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { useMemoFirebase } from "@/hooks/use-memo-firebase";
import { addDonation, updateDonation, cancelDonation } from "@/lib/firebase/donations";
import { useDoc } from "@/firebase";
import { doc } from "firebase/firestore";

export default function DonorDashboard() {
  const { user, firestore } = useAuth();
  
  const userProfileQuery = useMemoFirebase(
    () => (firestore && user ? doc(firestore, "users", user.uid) : null),
    [firestore, user]
  );
  const { data: userProfile, loading: profileLoading } = useDoc<User>(userProfileQuery);

  const donationsQuery = useMemoFirebase(
    () => (firestore && user ? query(collection(firestore, "donations"), where("donorId", "==", user.uid)) : null),
    [firestore, user]
  );
  const { data: donations, loading } = useCollection<Donation>(donationsQuery);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDonation, setEditingDonation] = useState<Donation | null>(null);
  const { toast } = useToast();

  const handleSaveDonation = async (data: DonationFormValues) => {
    if (!user || !userProfile) return;

    try {
      if (editingDonation) {
        await updateDonation(editingDonation.id!, data);
        toast({
          title: "Donation Updated!",
          description: "Your donation details have been saved.",
        });
      } else {
        await addDonation(user.uid, userProfile.address, data);
        toast({
          title: "Donation Submitted!",
          description: "Thank you for your generosity. Your donation is now pending.",
        });
      }
      setIsDialogOpen(false);
      setEditingDonation(null);
    } catch (error: any) {
      console.error("Error saving donation:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Could not save the donation. Please try again.",
      });
    }
  };

  const handleEdit = (donation: Donation) => {
    setEditingDonation(donation);
    setIsDialogOpen(true);
  };

  const handleCancel = async (donationId: string) => {
    try {
      await cancelDonation(donationId);
      toast({
        variant: "destructive",
        title: "Donation Cancelled",
        description: "Your donation has been cancelled.",
      });
    } catch (error) {
      console.error("Error cancelling donation:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not cancel the donation. Please try again.",
      });
    }
  };

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">My Donations</h1>
        <div className="ml-auto flex items-center gap-2">
            <Button size="sm" className="h-8 gap-1" onClick={() => { setEditingDonation(null); setIsDialogOpen(true); }} disabled={profileLoading}>
                {profileLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <PlusCircle className="h-3.5 w-3.5" />}
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    New Donation
                </span>
            </Button>
            <NewDonationDialog
                isOpen={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSave={handleSaveDonation}
                donation={editingDonation}
                userAddress={userProfile?.address}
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
            {loading && (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            )}
            {!loading && donations && (
              <DonationsTable donations={donations} onEdit={handleEdit} onCancel={handleCancel} />
            )}
          </div>
        </TabsContent>
        <TabsContent value="map" className="flex-1">
          <div className="rounded-lg border border-dashed shadow-sm h-full overflow-hidden">
             <DonorMap donations={donations || []} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
