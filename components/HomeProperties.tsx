import Property from '@/models/Property';
import connectToDB from '@/config/database';
import PropertyCard from './PropertyCard';
import Link from 'next/link';
import { connection } from 'next/server';

const HomeProperties = async () => {
  // Properties change at runtime, so read them per request
  await connection();

  // Connect to the database
  await connectToDB();

  // Fetch properties from the database
  const recentProperties = await Property.find({})
    .sort({ createdAt: -1 })
    .limit(3)
    .lean(); // Fetch the

  return (
    <>
      <section className='px-4 py-6'>
        <h2 className='text-3xl font-bold text-blue-500 mb-6 text-center'>
          Recent Properties
        </h2>
        <div className='container-xl lg:container m-auto px-4 py-6'>
          {recentProperties.length == 0 ? (
            <p>Property not found</p>
          ) : (
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              {recentProperties.map((property) => (
                <PropertyCard
                  key={property._id.toString()}
                  property={property}
                />
              ))}
            </div>
          )}
        </div>
      </section>
      <section className='m-auto max-w-lg my-6 px-6'>
        <Link
          href='/properties'
          className='block bg-black text-2xl text-white text-center py-4 rounded-lg hover:bg-blue-500 transition-colors duration-300'
        >
          View All Properties
        </Link>
      </section>
    </>
  );
};

export default HomeProperties;
