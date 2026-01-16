"use client";

import { APIProvider, Map, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";
import type { Donation } from "@/lib/types";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { useState } from "react";

interface DonationMapProps {
  donations: Donation[];
  selectedDonationId: string | null;
  onMarkerClick: (id: string) => void;
}

export function DonationMap({ donations, selectedDonationId, onMarkerClick }: DonationMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex items-center justify-center h-full bg-muted">
        <Alert variant="destructive" className="w-3/4">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Google Maps API Key Missing</AlertTitle>
          <AlertDescription>
            Please add your Google Maps API key to your environment variables as `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` to enable map functionality.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const defaultCenter = {
    lat: 34.0522,
    lng: -118.2437,
  };

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={defaultCenter}
        defaultZoom={12}
        mapId="foodconnect-map"
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        className="w-full h-full"
      >
        {donations.map((donation) => (
          <AdvancedMarker
            key={donation.donationId}
            position={donation.pickupAddress.coordinates}
            onClick={() => onMarkerClick(donation.donationId)}
          >
            <Pin 
                background={donation.donationId === selectedDonationId ? '#FFB347' : '#64B5F6'}
                borderColor={donation.donationId === selectedDonationId ? '#c27c00' : '#005a9c'}
                glyphColor={donation.donationId === selectedDonationId ? '#442600' : '#FFFFFF'}
            />
          </AdvancedMarker>
        ))}
      </Map>
    </APIProvider>
  );
}
