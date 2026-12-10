'use server';
import connectToDB from '@/config/database';
import { getSessionUser } from '@/utils/getSessionUser';
import Message from '@/models/Message';

async function addMessage(previousState, formData) {
  await connectToDB();
  const sessionUser = await getSessionUser();
  if (!sessionUser || !sessionUser.userId) {
    return { error: 'User not authenticated' };
  }

  const { userId } = sessionUser;

  if (userId === formData.get('recipient')) {
    return { error: 'You cannot send a message to yourself' };
  }

  console.log('Form Data:', {
    sender: userId,
    recipient: formData.get('recipient'),
    property: formData.get('property'),
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    body: formData.get('body'),
  });
  return;

  const messageData = {
    sender: userId,
    recipient: formData.get('recipient') as string,
    property: formData.get('property') as string,
    name: formData.get('name') as string,
    email: formData.get('email') as string,
    phone: formData.get('phone') as string,
    body: formData.get('body') as string,
  };

  const newMessage = new Message(messageData);
  await newMessage.save();

  return { submitted: true, message: 'Message sent successfully' };
}

export default addMessage;
