import { Suspense } from 'react';

type SearchParams = PageProps<'/properties/search-results'>['searchParams'];

const SearchResultsPage = ({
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
  console.log('Search Results Page - Location:', location);
  console.log('Search Results Page - Property Type:', propertyType);
  return <div>SEARCH RESULTS</div>;
};

export default SearchResultsPage;
