import { Suspense } from 'react';
import { connection } from 'next/server';
import PropertyCard from '@/components/PropertyCard';
import type { PropertyData } from '@/types/property';
import connectDB from '@/config/database';
import User from '@/models/Users';
import { getSessionUser } from '@/utils/getSessionUser';

async function getSavedProperties() {
  await connectDB();
  const sessionUser = await getSessionUser();
  if (!sessionUser || !sessionUser.userId) {
    throw new Error('User ID is required');
  }

  const { userId } = sessionUser;

  const user = await User.findById(userId).populate('bookmarks');

  if (!user) {
    throw new Error('User not found');
  }

  return user.bookmarks;
}

// The page frame is static and part of the prerendered shell. Only the
// user-specific list waits for the request.
const SavedPropertiesPage = () => {
  return (
    <section className='px-4 py-6'>
      <div className='container lg:container mx-auto px-4 py-6'>
        <h1 className='text-2xl font-bold mb-4'>Saved Properties</h1>
        <Suspense
          fallback={
            <p className='text-gray-500'>Loading saved properties...</p>
          }
        >
          <SavedPropertiesList />
        </Suspense>
      </div>
    </section>
  );
};

const SavedPropertiesList = async () => {
  // User-specific (session + DB), so render per request.
  await connection();
  const savedProperties = await getSavedProperties();

  if (savedProperties.length === 0) {
    return <p>You have no saved properties.</p>;
  }

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
      {savedProperties.map((property: PropertyData) => (
        <PropertyCard key={property._id.toString()} property={property} />
      ))}
    </div>
  );
};

export default SavedPropertiesPage;
