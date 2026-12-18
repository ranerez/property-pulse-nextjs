import { Suspense } from 'react';
import PropertyCard from '@/components/PropertyCard';
import Property from '@/models/Property';
import connectDB from '@/config/database';
import { connection } from 'next/server';
import { convertToSerializableObject } from '@/utils/convertToObject';
import Pagination from '@/components/Pagination';

type SearchParams = PageProps<'/properties'>['searchParams'];

// The page frame is static; only the property list waits for the request.
const PropertiesPage = function ({ searchParams }: PageProps<'/properties'>) {
  return (
    <section className='px-4 py-6'>
      <div className='container-xl lg:container m-auto px-4 py-6'>
        <Suspense
          fallback={<p className='text-gray-500'>Loading properties...</p>}
        >
          <PropertiesList searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
};

const PropertiesList = async function ({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  // searchParams is a Promise — unwrap it inside the Suspense boundary
  const { page = '1', pageSize = '9' } = await searchParams;

  // Properties change at runtime, so read them per request
  await connection();

  // Connect to the database
  await connectDB();
  const skip = (Number(page) - 1) * Number(pageSize);
  const total = await Property.countDocuments({});

  // Fetch properties from the database
  const properties = await Property.find({}).skip(skip).limit(Number(pageSize));

  // Convert properties to serializable objects
  const serializableProperties = properties.map(convertToSerializableObject);

  const showPagination = total > Number(pageSize);

  return serializableProperties.length == 0 ? (
    <p>Property not found</p>
  ) : (
    <>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        {serializableProperties.map((property) => (
          <PropertyCard key={property._id.toString()} property={property} />
        ))}
      </div>
      {showPagination && (
        <Pagination
          total={total}
          page={Number(page)}
          pageSize={Number(pageSize)}
        />
      )}
    </>
  );
};

export default PropertiesPage;
