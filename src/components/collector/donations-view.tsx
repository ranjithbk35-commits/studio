"use client";

import { useState, useEffect } from "react";
import type { Donation } from "@/lib/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";
import { DonationMap } from "./donation-map";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Truck } from "lucide-react";
import { useAuth, useCollection } from "@/firebase";
import { collection, query, where, Timestamp } from "firebase/firestore";
import { useMemoFirebase } from "@/hooks/use-memo-firebase";
import { acceptDonation } from "@/lib/firebase/donations";

function DonationCard({ donation, onSelect, isSelected }: { donation: Donation, onSelect: (id: string | null) => void, isSelected: boolean }) {
    const { toast } = useToast();
    const [timeAgo, setTimeAgo] = useState('');
    const { user } = useAuth();
    const [isAccepting, setIsAccepting] = useState(false);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (donation.createdAt) {
            const date = donation.createdAt instanceof Timestamp ? donation.createdAt.toDate() : new Date(donation.createdAt as string);
            setTimeAgo(formatDistanceToNow(date, { addSuffix: true }));
            interval = setInterval(() => {
                setTimeAgo(formatDistanceToNow(date, { addSuffix: true }));
            }, 60000);
        }
        return () => clearInterval(interval);
    }, [donation.createdAt]);
    
    const handleAccept = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!user || !donation.id) return;
        setIsAccepting(true);

        try {
            await acceptDonation(donation.id, user.uid);
            toast({
                title: "Pickup Accepted!",
                description: `You are now scheduled to pick up the donation from ${donation.pickupAddress.street}.`,
            });
        } catch (error) {
            console.error("Error accepting donation:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not accept the pickup. Please try again.",
            });
        } finally {
            setIsAccepting(false);
        }
    }

    return (
        <Card 
            className={cn("cursor-pointer hover:bg-secondary transition-colors", isSelected && "ring-2 ring-primary")}
            onClick={() => onSelect(donation.id ?? null)}
        >
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg capitalize">{donation.foodType}</CardTitle>
                        <CardDescription>{donation.sourceType}</CardDescription>
                    </div>
                    <Badge variant="outline" className="capitalize">{donation.quality}</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <p className="font-semibold">{donation.quantity} {donation.unit}</p>
                <p className="text-sm text-muted-foreground">{donation.pickupAddress.street}</p>
                <p className="text-sm text-muted-foreground">Posted {timeAgo}</p>
            </CardContent>
            <CardFooter>
                <Button className="w-full" onClick={handleAccept} disabled={isAccepting}>
                    {isAccepting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Truck className="mr-2 h-4 w-4"/>}
                    {isAccepting ? "Accepting..." : "Accept Pickup"}
                </Button>
            </CardFooter>
        </Card>
    );
}

export function DonationsView() {
    const { firestore } = useAuth();
    const donationsQuery = useMemoFirebase(
        () => (firestore ? query(collection(firestore, "donations"), where("status", "==", "pending")) : null),
        [firestore]
    );
    const { data: availableDonations, loading } = useCollection<Donation>(donationsQuery);

    const [selectedDonationId, setSelectedDonationId] = useState<string | null>(null);
    const [collectorLocation, setCollectorLocation] = useState<{lat: number; lng: number} | null>(null);
    

    useEffect(() => {
        let watchId: number;
        if (navigator.geolocation) {
            watchId = navigator.geolocation.watchPosition(
                (position) => {
                    setCollectorLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    });
                },
                (error) => {
                    console.error("Error getting user location:", error);
                },
                {
                    enableHighAccuracy: true,
                    timeout: 5000,
                    maximumAge: 0,
                }
            );
        }

        return () => {
            if (watchId && navigator.geolocation) {
                navigator.geolocation.clearWatch(watchId);
            }
        };
    }, []);

    const handleSelect = (id: string | null) => {
        setSelectedDonationId(prevId => prevId === id ? null : id);
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 h-full">
            <div className="lg:col-span-2 h-[400px] lg:h-full relative">
                <DonationMap 
                    donations={availableDonations || []} 
                    selectedDonationId={selectedDonationId}
                    onMarkerClick={(id) => handleSelect(id)}
                    collectorLocation={collectorLocation}
                />
            </div>
            <div className="lg:col-span-1 h-full">
                <ScrollArea className="h-[calc(100vh-150px)] lg:h-full">
                    <div className="p-4 space-y-4">
                        <h2 className="text-xl font-semibold px-2">Nearby</h2>
                        {loading && (
                            <div className="flex justify-center items-center h-64">
                                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                            </div>
                        )}
                        {!loading && availableDonations && availableDonations.map((donation) => (
                           <DonationCard 
                                key={donation.id} 
                                donation={donation} 
                                onSelect={handleSelect}
                                isSelected={donation.id === selectedDonationId}
                           />
                        ))}
                         {!loading && (!availableDonations || availableDonations.length === 0) && (
                            <p className="p-4 text-center text-muted-foreground">No available donations right now.</p>
                         )}
                    </div>
                </ScrollArea>
            </div>
        </div>
    );
}
