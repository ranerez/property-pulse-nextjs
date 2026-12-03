import { Suspense } from 'react';
import PropertyCard from '@/components/PrepertyCard';
import Property from '@/models/Property';
import connectToDB from '@/config/database';
import { connection } from 'next/server';
import { convertToSerializableObject } from '@/utils/convertToObject';
import type { PropertyData } from '@/types/property';

// The page frame is static; only the property list waits for the request.
const PropertiesPage = function () {
  return (
    <section className='px-4 py-6'>
      <div className='container-xl lg:container m-auto px-4 py-6'>
        <Suspense
          fallback={<p className='text-gray-500'>Loading properties...</p>}
        >
          <PropertiesList />
        </Suspense>
      </div>
    </section>
  );
};

const PropertiesList = async function () {
  // Properties change at runtime, so read them per request
  await connection();

  // Connect to the database
  await connectToDB();

  // Fetch properties from the database
  const properties = await Property.find({}).lean<PropertyData[]>();

  // Convert properties to serializable objects
  const serializableProperties = properties.map(convertToSerializableObject);

  return serializableProperties.length == 0 ? (
    <p>Property not found</p>
  ) : (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
      {serializableProperties.map((property) => (
        <PropertyCard key={property._id.toString()} property={property} />
      ))}
    </div>
  );
};

export default PropertiesPage;
