'use client';

import { GoogleMap, LoadScript } from '@react-google-maps/api';

export default function TestMap() {
  return (
    <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!}>
      <GoogleMap
        mapContainerStyle={{ width: '100%', height: '300px' }}
        center={{ lat: 24.8607, lng: 67.0011 }}
        zoom={12}
      />
    </LoadScript>
  );
}
