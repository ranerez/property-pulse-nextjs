import Image from 'next/image';
import type { PropertyData } from '@/types/property';
import Link from 'next/link';
import {
  FaBed,
  FaBath,
  FaRulerCombined,
  FaMoneyBill,
  FaMapMarker,
} from 'react-icons/fa';

const PropertyCard = ({ property }: { property: PropertyData }) => {
  const getRatesDisplay = () => {
    const { rates } = property;
    if (rates.monthly) {
      return `$${rates.monthly}/mo`;
    } else if (rates.weekly) {
      return `$${rates.weekly}/wk`;
    } else if (rates.nightly) {
      return `$${rates.nightly}/night`;
    }
    return null;
  };
  return (
    <div className='rounded-xl shadow-md relative'>
      <Link
        href={`/properties/${property._id}`}
        className='relative block w-full aspect-[4/3] overflow-hidden rounded-t-xl'
      >
        <Image
          src={property.images[0]}
          alt={property.name}
          fill
          className='object-cover'
          sizes='(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'
        />
      </Link>
      <div className='p-4'>
        <div className='text-left md:text-center lg:text-left mb-6'>
          <div className='text-gray-600'>{property.type}</div>
          <h3 className='text-xl font-bold'>{property.name}</h3>
        </div>
        <h3 className='absolute top-2.5 right-2.5 bg-white px-4 py-2 rounded-lg text-blue-500 font-bold text-right md:text-center lg:text-right'>
          {getRatesDisplay()}
        </h3>

        <div className='flex justify-center gap-4 text-gray-500 mb-4'>
          <p className='flex items-center gap-1 md:hidden lg:inline'>
            <FaBed /> {property.beds} <span>Beds</span>
          </p>
          <p className='flex items-center gap-1 md:hidden lg:inline'>
            <FaBath /> {property.baths} <span>Baths</span>
          </p>
          <p className='flex items-center gap-1 md:hidden lg:inline'>
            <FaRulerCombined />
            {property.square_feet} <span>sqft</span>
          </p>
        </div>

        <div className='flex justify-center gap-4 text-green-900 text-sm mb-4'>
          {property.rates.weekly && (
            <p>
              <FaMoneyBill className='md:hidden lg:inline' />{' '}
              {property.rates.weekly} Weekly
            </p>
          )}
          {property.rates.monthly && (
            <p>
              <FaMoneyBill className='md:hidden lg:inline' />{' '}
              {property.rates.monthly} Monthly
            </p>
          )}
        </div>

        <div className='border border-gray-100 mb-5'></div>

        <div className='flex flex-col lg:flex-row justify-between mb-4'>
          <div className='flex align-middle gap-2 mb-4 lg:mb-0'>
            <FaMapMarker className='text-lg text-orange-700' />
            <span className='text-orange-700'>
              {property.location.city}, {property.location.state}
            </span>
          </div>
          <Link
            href={`/properties/${property._id}`}
            className='h-9 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-center text-sm'
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
