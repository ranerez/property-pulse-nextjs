'use server';
import Property from '@/models/Property';
import Cloudinary from '@/config/cloudinary';
import { getSessionUser } from '@/utils/getSessionUser';
import connectDB from '@/config/database';
import { revalidatePath } from 'next/cache';

async function deleteProperty(id: string) {
  const user = await getSessionUser();
  if (!user || !user.userId) throw new Error('User Not Found');

  await connectDB();

  const property = await Property.findById(id);
  if (!property) throw new Error('Property not found');
  if (property.owner.toString() !== user.userId.toString())
    throw new Error('Unauthorized');

  const publicIds = property.images.map((image: string) => {
    const parts = image.split('/');
    const publicIdWithExtension = parts[parts.length - 1];
    const publicId = publicIdWithExtension.split('.')[0];
    return publicId;
  });

  if (publicIds.length > 0) {
    for (const publicId of publicIds) {
      await Cloudinary.uploader.destroy(`propertypulse/${publicId}`);
    }
  }

  await property.deleteOne();
  revalidatePath('/', 'layout');
}

export default deleteProperty;
