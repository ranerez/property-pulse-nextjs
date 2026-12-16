'use server';
import connectDB from '@/config/database';
import { getSessionUser } from '@/utils/getSessionUser';
import Message from '@/models/Message';
import { revalidatePath } from 'next/cache';
import User from '@/models/Users';

async function markMessageAsRead(messageId: string) {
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

  const message = await Message.findById(messageId);

  if (!message) {
    throw new Error('Message not found');
  }

  if (message.recipient.toString() !== userId.toString()) {
    throw new Error('You are not authorized to mark this message as read');
  }

  message.read = !message.read;

  revalidatePath('/messages', 'page');

  await message.save();

  return message.read;
}

export default markMessageAsRead;
