"use client";

import { useState, useEffect } from "react";
import type { Donation } from "@/lib/types";
import { mockDonations } from "@/lib/data";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";
import { DonationMap } from "./donation-map";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Truck } from "lucide-react";

function DonationCard({ donation, onSelect, isSelected }: { donation: Donation, onSelect: (id: string | null) => void, isSelected: boolean }) {
    const { toast } = useToast();
    const [timeAgo, setTimeAgo] = useState('');

    useEffect(() => {
        // This effect runs only on the client
        if (donation.createdAt) {
            setTimeAgo(formatDistanceToNow(new Date(donation.createdAt), { addSuffix: true }));
        }
        const interval = setInterval(() => {
            if (donation.createdAt) {
                setTimeAgo(formatDistanceToNow(new Date(donation.createdAt), { addSuffix: true }));
            }
        }, 60000); // Update every minute

        return () => clearInterval(interval);
    }, [donation.createdAt]);
    
    const handleAccept = (e: React.MouseEvent) => {
        e.stopPropagation();
        toast({
            title: "Pickup Accepted!",
            description: `You are now scheduled to pick up the donation from ${donation.pickupAddress.street}.`,
        });
    }

    return (
        <Card 
            className={cn("cursor-pointer hover:bg-secondary transition-colors", isSelected && "ring-2 ring-primary")}
            onClick={() => onSelect(donation.donationId)}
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
                <Button className="w-full" onClick={handleAccept}>
                    <Truck className="mr-2 h-4 w-4"/>
                    Accept Pickup
                </Button>
            </CardFooter>
        </Card>
    );
}


export function DonationsView() {
    const [selectedDonationId, setSelectedDonationId] = useState<string | null>(null);
    const [collectorLocation, setCollectorLocation] = useState<{lat: number; lng: number} | null>(null);
    const availableDonations = mockDonations.filter(d => d.status === 'pending');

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
        if (id === selectedDonationId) {
            setSelectedDonationId(null);
        } else {
            setSelectedDonationId(id);
        }
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 h-full">
            <div className="lg:col-span-2 h-[400px] lg:h-full relative">
                <DonationMap 
                    donations={availableDonations} 
                    selectedDonationId={selectedDonationId}
                    onMarkerClick={(id) => handleSelect(id)}
                    collectorLocation={collectorLocation}
                />
            </div>
            <div className="lg:col-span-1 h-full">
                <ScrollArea className="h-[calc(100vh-150px)] lg:h-full">
                    <div className="p-4 space-y-4">
                        <h2 className="text-xl font-semibold px-2">Nearby</h2>
                        {availableDonations.map((donation) => (
                           <DonationCard 
                                key={donation.donationId} 
                                donation={donation} 
                                onSelect={handleSelect}
                                isSelected={donation.donationId === selectedDonationId}
                           />
                        ))}
                    </div>
                </ScrollArea>
            </div>
        </div>
    );
}
