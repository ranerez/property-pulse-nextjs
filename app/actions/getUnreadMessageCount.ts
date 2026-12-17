'use server';
import connectDB from '@/config/database';
import Message from '@/models/Message';
import { getSessionUser } from '@/utils/getSessionUser';

async function getUnreadMessageCount(): Promise<{ count: number }> {
  const sessionUser = await getSessionUser();
  if (!sessionUser || !sessionUser.userId) {
    return { count: 0 };
  }

  await connectDB();

  const count = await Message.countDocuments({
    recipient: sessionUser.userId,
    read: false,
  });
  return { count };
}

export default getUnreadMessageCount;
