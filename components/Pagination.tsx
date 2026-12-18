import Link from 'next/link';

const Pagination = ({
  total,
  page,
  pageSize,
}: {
  total: number;
  page: number;
  pageSize: number;
}) => {
  const totalPages = Math.ceil(total / pageSize);

  return (
    <section className='container mx-auto flex justify-center items-center my-8'>
      <Link
        href={`?page=${page - 1}`}
        className={
          page === 1
            ? 'mr-2 px-2 py-1 border border-gray-300 rounded cursor-not-allowed text-gray-300'
            : 'mr-2 px-2 py-1 border border-gray-300 rounded'
        }
      >
        Previous
      </Link>
      <span className='mx-2'>
        Page {page} of {totalPages}
      </span>
      <Link
        href={`?page=${page + 1}`}
        className={
          page === totalPages
            ? 'ml-2 px-2 py-1 border border-gray-300 rounded cursor-not-allowed text-gray-300'
            : 'ml-2 px-2 py-1 border border-gray-300 rounded'
        }
      >
        Next
      </Link>
    </section>
  );
};

export default Pagination;
