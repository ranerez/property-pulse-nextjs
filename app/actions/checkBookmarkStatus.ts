'use server';
import User from '@/models/Users';
import { getSessionUser } from '@/utils/getSessionUser';
import connectDB from '@/config/database';

async function checkBookmarkStatus(propertyId: string) {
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

  const isBookmarked = user.bookmarks.includes(propertyId);

  return { isBookmarked };
}

export default checkBookmarkStatus;
