import { Suspense } from 'react';
import Property from '@/models/Property';
import connectToDB from '@/config/database';
import PropertyHeaderImage from '@/components/PropertyHeaderImage';
import Link from 'next/link';
import { connection } from 'next/server';
import { FaArrowLeft } from 'react-icons/fa';
import PropertyDetails from '@/components/PropertyDetails';
import PropertyImages from '@/components/PropertyImages';
import { convertToSerializableObject } from '@/utils/convertToObject';
import BookmarkButton from '@/components/BookmarkButton';
import PropertyContactForm from '@/components/PropertyContactForm';
import ShareButtons from '@/components/ShareButtons';

const BackLink = () => (
  <div className='container m-auto py-6 px-6'>
    <Link
      href='/properties'
      className='text-blue-500 hover:text-blue-600 flex items-center'
    >
      <FaArrowLeft className='mr-2' /> Back to Properties
    </Link>
  </div>
);

// The page frame is static; only the property data waits for the request.
const PropertyPage = function ({ params }) {
  return (
    <Suspense
      fallback={
        <section className='px-4 py-6'>
          <BackLink />
          <p className='text-gray-500 px-6'>Loading property...</p>
        </section>
      }
    >
      <PropertyContent params={params} />
    </Suspense>
  );
};

const PropertyContent = async function ({ params }) {
  const { id } = await params;
  // Property data changes at runtime, so read it per request
  await connection();
  await connectToDB();
  const property = await Property.findById(id).lean();
  if (!property) {
    return (
      <section className='px-4 py-6'>
        <BackLink />
        <p>Property not found</p>
      </section>
    );
  }
  const serializableProperty = convertToSerializableObject(property);
  return (
    <>
      <section className='px-4 py-6'>
        <PropertyHeaderImage image={serializableProperty.images[0]} />
        <section>
          <BackLink />
        </section>
      </section>
      <section className='bg-blue-50'>
        <div className='container m-auto py-10 px-6'>
          <div className='grid grid-cols-[7fr_3fr] w-full gap-6'>
            <PropertyDetails property={serializableProperty} />
            <aside className='space-y-4 mt-10'>
              <BookmarkButton property={serializableProperty} />
              <ShareButtons property={serializableProperty} />
              <PropertyContactForm property={serializableProperty} />
            </aside>
          </div>
        </div>
      </section>
      <PropertyImages images={serializableProperty.images} />
    </>
  );
};

export default PropertyPage;
