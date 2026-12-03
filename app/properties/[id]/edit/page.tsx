import { Suspense } from 'react';
import PropertyEditForm from '@/components/PropertyEditForm';
import ConnectDB from '@/config/database';
import Property from '@/models/Property';
import { convertToSerializableObject } from '@/utils/convertToObject';
import type { PropertyData } from '@/types/property';
import { connection } from 'next/server';

// The page frame is static; only the form data waits for the request.
const PropertyEditPage = ({ params }: PageProps<'/properties/[id]/edit'>) => {
  return (
    <section className='bg-blue-50'>
      <div className='container m-auto max-w-2xl py-24'>
        <div className='bg-white px-6 py-8 mb-4 shadow-md rounded-md border m-4 md:m-0'>
          <Suspense
            fallback={<p className='text-gray-500'>Loading property...</p>}
          >
            <PropertyEditContent params={params} />
          </Suspense>
        </div>
      </div>
    </section>
  );
};

const PropertyEditContent = async ({
  params,
}: Pick<PageProps<'/properties/[id]/edit'>, 'params'>) => {
  const { id } = await params;
  // Must show the latest data when editing, so read it per request
  await connection();
  await ConnectDB();
  const propertyDoc = await Property.findById(id).lean<PropertyData>();

  if (!propertyDoc) {
    return <h2>Property not found</h2>;
  }

  const property = convertToSerializableObject(propertyDoc);
  return <PropertyEditForm property={property} />;
};

export default PropertyEditPage;
