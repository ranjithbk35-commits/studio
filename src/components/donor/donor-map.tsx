"use client";

import { APIProvider, Map, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";
import type { Donation } from "@/lib/types";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

interface DonorMapProps {
  donations: Donation[];
}

export function DonorMap({ donations }: DonorMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex items-center justify-center h-full bg-muted p-4">
        <Alert variant="destructive" className="w-3/4">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Google Maps API Key Missing</AlertTitle>
          <AlertDescription>
            To see the map, please get a Google Maps API key and add it to a <code>.env.local</code> file as <code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=YOUR_KEY_HERE</code>. You may need to restart the development server.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const defaultCenter = {
    lat: 34.0522,
    lng: -118.2437,
  };

  const mapCenter = donations.length > 0 ? donations[0].pickupAddress.coordinates : defaultCenter;

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        center={mapCenter}
        zoom={11}
        mapId="foodconnect-donor-map"
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        className="w-full h-full"
      >
        {donations.map((donation) => (
          <AdvancedMarker
            key={donation.donationId}
            position={donation.pickupAddress.coordinates}
          >
            <Pin />
          </AdvancedMarker>
        ))}
      </Map>
    </APIProvider>
  );
}
