import { Suspense } from 'react';
import Image from 'next/image';
import { connection } from 'next/server';
import ConnectDB from '@/config/database';
import Property from '@/models/Property';
import { getSessionUser } from '@/utils/getSessionUser';
import profileDefault from '@/assets/images/profile.png';
import ProfileProperties from '@/components/ProfileProprties';
import { convertToSerializableObject } from '@/utils/convertToObject';

// The page frame is static, so it's part of the prerendered shell and shows
// instantly on navigation. Only the user-specific content waits for the request.
const ProfilePage = () => {
  return (
    <section className='bg-blue-50'>
      <div className='container m-auto py-24'>
        <div className='bg-white px-6 py-8 mb-4 shadow-md rounded-md border m-4 md:m-0'>
          <h1 className='text-3xl font-bold mb-4'>Your Profile</h1>
          <Suspense
            fallback={<p className='text-gray-500'>Loading your profile...</p>}
          >
            <ProfileContent />
          </Suspense>
        </div>
      </div>
    </section>
  );
};

const ProfileContent = async () => {
  // User-specific, so render per request. next-auth also calls `new Date()`
  // while checking the session, which isn't allowed during prerendering.
  await connection();
  const sessionUser = await getSessionUser();
  if (!sessionUser?.userId) {
    throw new Error('User not authenticated');
  }
  const { userId } = sessionUser;

  await ConnectDB();
  const userProperties = await Property.find({ owner: userId }).lean();
  const serializedProperties = userProperties.map((property) => ({
    ...convertToSerializableObject(property),
  }));

  return (
    <div className='flex flex-col md:flex-row'>
      <div className='md:w-1/4 mx-20 mt-10'>
        <div className='mb-4'>
          <Image
            className='h-32 w-32 md:h-48 md:w-48 rounded-full mx-auto md:mx-0'
            src={sessionUser.user.image || profileDefault}
            alt='User'
            width={192}
            height={192}
          />
        </div>
        <h2 className='text-2xl mb-4'>
          <span className='font-bold block'>Name: </span>{' '}
          {sessionUser.user.name}
        </h2>
        <h2 className='text-2xl'>
          <span className='font-bold block'>Email: </span>{' '}
          {sessionUser.user.email}
        </h2>
      </div>

      <div className='md:w-3/4 md:pl-4'>
        <h2 className='text-xl font-semibold mb-4'>Your Listings</h2>
        {userProperties.length === 0 ? (
          <p className='text-gray-600'>You have no listings.</p>
        ) : (
          <ProfileProperties userProperties={serializedProperties} />
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
