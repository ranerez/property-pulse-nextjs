'use client';
import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { useSession } from 'next-auth/react';
import { toast } from 'react-toastify';
import { FaPaperPlane } from 'react-icons/fa';
import type { PropertyData } from '@/types/property';
import addMessage from '@/app/actions/addMessage';

const PropertyContactForm = ({ property }: { property: PropertyData }) => {
  const { data: session } = useSession();
  const [state, formAction] = useActionState(addMessage, {});
  const { pending } = useFormStatus();

  useEffect(() => {
    if (state?.error) {
      toast.error(state.error || 'An error occurred while sending the message');
    } else if (state?.submitted) {
      toast.success('Message sent successfully!');
    }
  }, [state]);

  if (state?.submitted) {
    return <p className='text-green500 mb-4'>Message sent successfully!</p>;
  }

  return (
    session && (
      <div className='bg-white p-6 rounded-lg shadow-md'>
        <h3 className='text-xl font-bold mb-6'>Contact Property Manager</h3>
        <form action={formAction}>
          <input
            type='hidden'
            name='recipient'
            id='recipient'
            value={property.owner}
          />
          <input
            type='hidden'
            name='property'
            id='property'
            value={property._id}
          />
          <div className='mb-4'>
            <label
              className='block text-gray-700 text-sm font-bold mb-2'
              htmlFor='name'
            >
              Name:
            </label>
            <input
              className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
              id='name'
              type='text'
              placeholder='Enter your name'
              required
            />
          </div>
          <div className='mb-4'>
            <label
              className='block text-gray-700 text-sm font-bold mb-2'
              htmlFor='email'
            >
              Email:
            </label>
            <input
              className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
              id='email'
              type='email'
              placeholder='Enter your email'
              required
            />
          </div>
          <div className='mb-4'>
            <label
              className='block text-gray-700 text-sm font-bold mb-2'
              htmlFor='phone'
            >
              Phone:
            </label>
            <input
              className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
              id='phone'
              type='text'
              placeholder='Enter your phone number'
            />
          </div>
          <div className='mb-4'>
            <label
              className='block text-gray-700 text-sm font-bold mb-2'
              htmlFor='message'
            >
              Message:
            </label>
            <textarea
              className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 h-44 focus:outline-none focus:shadow-outline'
              id='message'
              placeholder='Enter your message'
            ></textarea>
          </div>
          <div>
            <button
              className='bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline flex items-center justify-center'
              type='submit'
            >
              <FaPaperPlane className='mr-2 cursor-pointer' /> Send Message
            </button>
          </div>
        </form>
      </div>
    )
  );
};

export default PropertyContactForm;
