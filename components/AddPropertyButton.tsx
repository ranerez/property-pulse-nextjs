'use client';
import { useFormStatus } from 'react-dom';

const AddPropertyButton = () => {
  const { pending } = useFormStatus();

  return (
    <button
      className='bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed'
      type='submit'
      disabled={pending}
    >
      {pending ? 'Adding...' : 'Add Property'}
    </button>
  );
};

export default AddPropertyButton;
