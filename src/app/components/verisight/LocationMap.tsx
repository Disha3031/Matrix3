'use client';

import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';

type LocationMapProps = {
  lat: number;
  lng: number;
};

const LocationMap = ({ lat, lng }: LocationMapProps) => {
  const position = { lat, lng };
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="text-sm text-destructive bg-destructive/20 p-3 rounded-md">
        Google Maps API key is not configured.
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <div className="h-64 w-full rounded-md overflow-hidden border">
        <Map
          defaultCenter={position}
          defaultZoom={10}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          mapId="verisight_map"
        >
          <AdvancedMarker position={position} />
        </Map>
      </div>
    </APIProvider>
  );
};

export default LocationMap;
