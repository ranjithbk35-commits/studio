"use client";

import { APIProvider, Map, AdvancedMarker, Pin, useMap } from "@vis.gl/react-google-maps";
import type { Donation } from "@/lib/types";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { useEffect, useRef } from "react";

interface DonationMapProps {
  donations: Donation[];
  selectedDonationId: string | null;
  onMarkerClick: (id: string) => void;
  collectorLocation: { lat: number; lng: number } | null;
}

function CollectorMarker({ collectorLocation }: { collectorLocation: { lat: number; lng: number } | null }) {
  const map = useMap();
  const centeredRef = useRef(false);

  useEffect(() => {
    if (map && collectorLocation && !centeredRef.current) {
      map.moveCamera({ center: collectorLocation, zoom: 14 });
      centeredRef.current = true;
    }
  }, [map, collectorLocation]);

  if (!collectorLocation) {
    return null;
  }

  return (
    <AdvancedMarker position={collectorLocation} title="Your Location">
      <div className="relative flex h-6 w-6 items-center justify-center">
        <div className="absolute h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
        <div className="relative h-3 w-3 rounded-full bg-blue-500" />
      </div>
    </AdvancedMarker>
  );
}


export function DonationMap({ donations, selectedDonationId, onMarkerClick, collectorLocation }: DonationMapProps) {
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
        <CollectorMarker collectorLocation={collectorLocation} />
      </Map>
    </APIProvider>
  );
}
