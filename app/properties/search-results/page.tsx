import { Suspense } from 'react';
import { io } from 'next/cache';
import ConnectDB from '@/config/database';
import Property from '@/models/Property';
import { convertToSerializableObject } from '@/utils/convertToObject';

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
  console.log('Search Results:', properties);
  return <div>SEARCH RESULTS</div>;
};

export default SearchResultsPage;
