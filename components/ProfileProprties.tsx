'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { PropertyData } from '@/types/property';
import deleteProperty from '@/app/actions/deletePropery';
import { useState } from 'react';
import { toast } from 'react-toastify';

const ProfileProperties = ({
  userProperties,
}: {
  userProperties: PropertyData[];
}) => {
  const [properties, setProperties] = useState<PropertyData[]>(userProperties);

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this property? This action cannot be undone.',
    );
    if (!confirmDelete) return;
    try {
      await deleteProperty(id);
      toast.success('Property deleted successfully');
      // Remove the deleted property from the state
      setProperties(properties.filter((p) => p._id.toString() !== id));
    } catch (error) {
      console.error('Error deleting property:', error);
      alert('Failed to delete property');
    }
  };
  return properties.map((property) => (
    <div className='mb-10' key={property._id.toString()}>
      <Link href='/properties/[id]' as={`/properties/${property._id}`}>
        <Image
          className='h-32 w-full rounded-md object-cover'
          src={property.images[0]}
          alt={property.name}
          width={1000}
          height={200}
        />
      </Link>
      <div className='mt-2'>
        <p className='text-lg font-semibold'>{property.name}</p>
        <p className='text-gray-600'>
          Address: {property.location.street} {property.location.city},{' '}
          {property.location.state} {property.location.zipcode}
        </p>
      </div>
      <div className='mt-2'>
        <Link
          href='/properties/[id]'
          as={`/properties/${property._id}/edit`}
          className='bg-blue-500 text-white px-3 py-3 rounded-md mr-2 hover:bg-blue-600'
        >
          Edit
        </Link>
        <button
          className='bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 cursor-pointer'
          type='button'
          onClick={() => handleDelete(property._id.toString())}
        >
          Delete
        </button>
      </div>
    </div>
  ));
};

export default ProfileProperties;
