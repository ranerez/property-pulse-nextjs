'use server';
import connectDB from '@/config/database';
import { getSessionUser } from '@/utils/getSessionUser';
import Property from '@/models/Property';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import cloudinary from '@/config/cloudinary';

async function addProperty(data: FormData) {
  await connectDB();
  const sessionUser = await getSessionUser();
  if (!sessionUser || !sessionUser.userId) {
    throw new Error('User not authenticated');
  }

  const { userId } = sessionUser;

  const amenities = data.getAll('amenities') as string[];
  const images = data
    .getAll('images')
    .filter(
      (image): image is File => image instanceof File && image.name !== '',
    );

  const propertyData = {
    owner: userId,
    type: data.get('type') as string,
    name: data.get('name') as string,
    description: data.get('description') as string,
    location: {
      street: data.get('location.street') as string,
      city: data.get('location.city') as string,
      state: data.get('location.state') as string,
      zipcode: data.get('location.zipcode') as string,
    },
    beds: Number(data.get('beds')),
    baths: Number(data.get('baths')),
    square_feet: Number(data.get('square_feet')),
    amenities,
    rates: {
      nightly: Number(data.get('rates.nightly')),
      weekly: Number(data.get('rates.weekly')),
      monthly: Number(data.get('rates.monthly')),
    },
    seller_info: {
      name: data.get('seller_info.name') as string,
      email: data.get('seller_info.email') as string,
      phone: data.get('seller_info.phone') as string,
    },
    images: [] as string[],
  };
  const imageUrls = [];
  for (const imageFile of images) {
    const imageBuffer = await imageFile.arrayBuffer();
    const imageArray = Array.from(new Uint8Array(imageBuffer));
    const imageData = Buffer.from(imageArray);
    const imageBase64 = imageData.toString('base64');
    const result = await cloudinary.uploader.upload(
      `data:image/png;base64,${imageBase64}`,
      {
        folder: 'propertypulse',
      },
    );
    imageUrls.push(result.secure_url);
  }
  propertyData.images = imageUrls;
  const newProperty = new Property(propertyData);
  await newProperty.save();
  revalidatePath('/', 'layout');
  redirect(`/properties/${newProperty._id.toString()}`);
}

export default addProperty;
