'use server';
import connectDB from '@/config/database';
import Property from '@/models/Property';
import { getSessionUser } from '@/utils/getSessionUser';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

async function updateProperty(propertyId: string, formData: FormData) {
  await connectDB();
  const sessionUser = await getSessionUser();
  if (!sessionUser || !sessionUser.userId) {
    throw new Error('User not authenticated');
  }

  const { userId } = sessionUser;
  const property = await Property.findById(propertyId);
  if (!property) {
    throw new Error('Property not found');
  }

  if (property.owner.toString() !== userId) {
    throw new Error('User is not the owner of this property');
  }

  const propertyData = {
    owner: userId,
    type: formData.get('type') as string,
    name: formData.get('name') as string,
    description: formData.get('description') as string,
    location: {
      street: formData.get('location.street') as string,
      city: formData.get('location.city') as string,
      state: formData.get('location.state') as string,
      zipcode: formData.get('location.zipcode') as string,
    },
    beds: Number(formData.get('beds')),
    baths: Number(formData.get('baths')),
    square_feet: Number(formData.get('square_feet')),
    amenities: formData.getAll('amenities') as string[],
    rates: {
      nightly: Number(formData.get('rates.nightly')),
      weekly: Number(formData.get('rates.weekly')),
      monthly: Number(formData.get('rates.monthly')),
    },
    seller_info: {
      name: formData.get('seller_info.name') as string,
      email: formData.get('seller_info.email') as string,
      phone: formData.get('seller_info.phone') as string,
    },
  };

  const updatedProperty = await Property.findByIdAndUpdate(
    propertyId,
    propertyData,
  );
  revalidatePath('/', 'layout');
  redirect(`/properties/${updatedProperty?._id}`);
}

export default updateProperty;
