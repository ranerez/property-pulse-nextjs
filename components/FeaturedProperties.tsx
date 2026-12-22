import connectDB from '@/config/database';
import Property from '@/models/Property';
import { connection } from 'next/server';
import FeaturedPropertyCard from './FeaturedPropertyCard';

const FeaturedProperties = async () => {
  await connection();
  await connectDB();
  const properties = await Property.find({ is_featured: true }).lean();
  return properties.length === 0 ? null : (
    <section className='bg-blue-50 px-4 pt-6 pb-10'>
      <h2 className='container-xl lg:container m-auto'>
        <div className='text-3xl font-bold text-center text-blue-500 mb-6'>
          Featured Properties
        </div>
      </h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {properties.map((property) => (
          <FeaturedPropertyCard
            property={property}
            key={property._id.toString()}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProperties;
