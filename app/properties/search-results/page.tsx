import { Suspense } from 'react';
import { io } from 'next/cache';
import ConnectDB from '@/config/database';
import Property from '@/models/Property';
import { convertToSerializableObject } from '@/utils/convertToObject';
import PropertyCard from '@/components/PropertyCard';
import PropertySearchForm from '@/components/PropertySearchForm';
import Link from 'next/link';
import { FaArrowAltCircleLeft } from 'react-icons/fa';

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

type SearchParams = PageProps<'/properties/search-results'>['searchParams'];

const SearchResultsPage = async ({
  searchParams,
}: PageProps<'/properties/search-results'>) => {
  return (
    <Suspense fallback={<div>Loading search results...</div>}>
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
};

const SearchResults = async ({
  searchParams,
}: {
  searchParams: SearchParams;
}) => {
  const { location, propertyType } = await searchParams;
  const locationTerm = Array.isArray(location) ? location[0] : location;
  const typeTerm = Array.isArray(propertyType) ? propertyType[0] : propertyType;
  // Search results must be fresh per request. Mongoose calls `new Date()`
  // internally, which isn't allowed while prerendering, so defer to request time.
  await io();
  await ConnectDB();
  const locationPattern = new RegExp(escapeRegExp(locationTerm ?? ''), 'i');
  const query: Record<string, unknown> = {
    $or: [
      { name: locationPattern },
      { description: locationPattern },
      { 'location.street': locationPattern },
      { 'location.city': locationPattern },
      { 'location.state': locationPattern },
      { 'location.zipcode': locationPattern },
    ],
  };
  if (typeTerm && typeTerm !== 'All') {
    const typePattern = new RegExp(escapeRegExp(typeTerm), 'i');
    query.type = typePattern;
  }
  const propertiesQueryResult = await Property.find(query).lean();
  const properties = convertToSerializableObject(propertiesQueryResult);
  return (
    <>
      <section className='bg-blue-700 py-4'>
        <div className='max-w-7xl m-auto px-4 flex flex-col items-start sm:p-6 lg:p-8'>
          <PropertySearchForm />
        </div>
      </section>
      <section className='px-4 py-6'>
        <div className='container-xl lg:container m-auto px-4 py-6'>
          <Link
            href='/properties'
            className='flex items-center text-blue-500 hover:underline mb-4'
          >
            <FaArrowAltCircleLeft className='mr-2 mb-1' />
            Back to All Properties
          </Link>
          <h1 className='text-2xl font-bold mb-4'>Search Results</h1>
          {properties.length > 0 ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
              {properties.map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
          ) : (
            <p className='text-gray-600'>No properties found.</p>
          )}
        </div>
      </section>
    </>
  );
};

export default SearchResultsPage;
