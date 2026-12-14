'use client';
import { useEffect, useState } from 'react';
import getUnreadMessageCount from '@/app/actions/getUnreadMessageCount';

const MessagesCount = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    getUnreadMessageCount()
      .then(setCount)
      .catch((error) => console.error('Failed to load message count', error));
  }, []);

  if (count === 0) return null;

  return (
    <span className='absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full'>
      {count}
    </span>
  );
};

export default MessagesCount;
