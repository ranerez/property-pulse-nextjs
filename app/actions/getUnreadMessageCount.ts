'use server';
import connectDB from '@/config/database';
import Message from '@/models/Message';
import { getSessionUser } from '@/utils/getSessionUser';

async function getUnreadMessageCount(): Promise<number> {
  const sessionUser = await getSessionUser();
  if (!sessionUser || !sessionUser.userId) {
    return 0;
  }

  await connectDB();

  return Message.countDocuments({
    recipient: sessionUser.userId,
    read: false,
  });
}

export default getUnreadMessageCount;
