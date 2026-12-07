'use server';
import User from '@/models/Users';
import { getSessionUser } from '@/utils/getSessionUser';
import connectDB from '@/config/database';
import { revalidatePath } from 'next/cache';

async function bookmarkProperty(propertyId: string) {
  await connectDB();
  const sessionUser = await getSessionUser();

  if (!sessionUser || !sessionUser.userId) {
    throw new Error('User ID is required');
  }

  const { userId } = sessionUser;

  const user = await User.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  let isBookmarked = user.bookmarks.includes(propertyId);

  let message;
  if (isBookmarked) {
    user.bookmarks.pull(propertyId);
    isBookmarked = false;
    message = 'Bookmark Removed';
  } else {
    user.bookmarks.push(propertyId);
    isBookmarked = true;
    message = 'Bookmark Added';
  }

  await user.save();
  revalidatePath('/properties/saved', 'page');

  return { message, isBookmarked };
}

export default bookmarkProperty;
