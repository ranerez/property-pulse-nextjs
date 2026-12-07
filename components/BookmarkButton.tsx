'use client';
import { FaBookmark } from 'react-icons/fa';
import bookmarkProperty from '@/app/actions/bookmarkProperty';
import { toast } from 'react-toastify';
import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';
import chechBookmarkStatus from '@/app/actions/checkBookmarkStatus';
import type { PropertyData } from '@/types/property';

const BookmarkButton = ({ property }: { property: PropertyData }) => {
  const { data: session } = useSession();
  const userId = session?.user?.id;

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }
    chechBookmarkStatus(property._id.toString())
      .then((res) => {
        setIsBookmarked(res.isBookmarked);
        setLoading(false);
      })
      .catch((error) => {
        toast.error(`Error checking bookmark status: ${error.message}`);
        setLoading(false);
      });
  }, [property._id, userId]);

  if (loading) {
    return <div className='text-center'>Loading...</div>;
  }

  async function handleClick() {
    if (!userId) {
      toast.error('You need to be logged in to bookmark a listing');
      return;
    }
    bookmarkProperty(property._id.toString())
      .then((res) => {
        setIsBookmarked(res.isBookmarked);
        toast.success(res.message);
      })
      .catch((error) => {
        toast.error(error.message);
      });
  }
  return isBookmarked ? (
    <button
      className='bg-red-500 hover:bg-red-600 text-white font-bold w-full py-2 px-4 rounded-full flex items-center justify-center cursor-pointer'
      onClick={handleClick}
    >
      <FaBookmark className='mr-2' />
      Remove Bookmark
    </button>
  ) : (
    <button
      className='bg-blue-500 hover:bg-blue-600 text-white font-bold w-full py-2 px-4 rounded-full flex items-center justify-center cursor-pointer'
      onClick={handleClick}
    >
      <FaBookmark className='mr-2' /> Bookmark Property
    </button>
  );
};

export default BookmarkButton;
