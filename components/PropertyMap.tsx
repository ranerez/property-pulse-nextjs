'use client';
import { useEffect, useState } from 'react';
import { setDefaults, fromAddress, OutputFormat } from 'react-geocode';
import type { PropertyData } from '@/types/property';
import MAP, { Marker } from 'react-map-gl/mapbox';
import 'mapbox-gl/dist/mapbox-gl.css';
import Image from 'next/image';
import pin from '@/assets/images/pin.svg';
import Spinner from './Spinner';

setDefaults({
  key: process.env.NEXT_PUBLIC_GOOGLE_GEOCODING_API_KEY,
  language: 'en',
  region: 'us',
  outputFormat: OutputFormat.JSON,
});

const PropertyMap = ({ property }: { property: PropertyData }) => {
  const [viewport, setViewport] = useState({
    latitude: 0,
    longitude: 0,
    zoom: 12,
    width: '100%',
    height: '500px',
  });
  const [loading, setLoading] = useState(true);
  const [geocodeError, setGeocodeError] = useState(false);

  const { street, city, state, zipcode } = property.location;
  const address = `${street} ${city} ${state} ${zipcode}`;

  useEffect(() => {
    const fetchCoords = async () => {
      try {
        const res = await fromAddress(address);
        // Check geocode results
        if (res.results.length === 0) {
          setGeocodeError(true);
          return;
        }

        const { lat, lng } = res.results[0].geometry.location;
        setViewport((v) => ({ ...v, latitude: lat, longitude: lng }));
      } catch (error) {
        console.log(error);
        setGeocodeError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCoords();
  }, [address]);

  if (loading) return <Spinner />;

  if (geocodeError)
    return <div className='text-xl'>No location data found</div>;

  // Map rendering goes here; viewport holds the geocoded coordinates.
  void viewport;

  if (geocodeError)
    return <div className='text-xl'>No location data found</div>;
  return (
    <div>
      <MAP
        initialViewState={viewport}
        style={{ width: '100%', height: '500px' }}
        mapStyle='mapbox://styles/mapbox/streets-v12'
        mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
      >
        <Marker
          longitude={viewport.longitude}
          latitude={viewport.latitude}
          anchor='bottom'
        >
          <Image src={pin} alt='Pin' width={30} height={30} />
        </Marker>
      </MAP>
    </div>
  );
};

export default PropertyMap;
