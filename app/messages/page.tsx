import { Suspense } from 'react';
import { connection } from 'next/server';
import connectDB from '@/config/database';
import Message from '@/models/Message';
import '@/models/Property';
import { convertToSerializableObject } from '@/utils/convertToObject';
import { getSessionUser } from '@/utils/getSessionUser';

// The page frame is static, so it's part of the prerendered shell and shows
// instantly on navigation. Only the user-specific messages wait for the request.
const MessagesPage = () => {
  return (
    <section className='bg-blue-50'>
      <div className='container m-auto py-24 max-w-6xl'>
        <div className='bg-white px-6 py-8 mb-4 shadow-md rounded-md border m-4 md:m-0'>
          <h1 className='text-3xl font-bold mb-4'>Your Messages</h1>
          <Suspense
            fallback={<p className='text-gray-500'>Loading your messages...</p>}
          >
            <MessagesList />
          </Suspense>
        </div>
      </div>
    </section>
  );
};

const MessagesList = async () => {
  // User-specific, so render per request. next-auth also reads the clock
  // while checking the session, which isn't allowed during prerendering.
  await connection();
  const sessionUser = await getSessionUser();
  if (!sessionUser || !sessionUser.userId) {
    throw new Error('User not authenticated');
  }
  const { userId } = sessionUser;

  await connectDB();
  const readMessages = await Message.find({
    recipient: userId,
    read: true,
  })
    .sort({ createdAt: -1 })
    .populate('sender', 'username')
    .populate('property', 'name')
    .lean();
  const unreadMessages = await Message.find({
    recipient: userId,
    read: false,
  })
    .sort({ createdAt: -1 })
    .populate('sender', 'username')
    .populate('property', 'name')
    .lean();
  const messages = [...unreadMessages, ...readMessages].map((messageDoc) => {
    const message = convertToSerializableObject(messageDoc);
    const sender = message.sender
      ? convertToSerializableObject(message.sender)
      : null;
    const property = message.property
      ? convertToSerializableObject(message.property)
      : null;
    return { ...message, sender, property };
  });

  return (
    <div className='space-4'>
      {messages.length === 0 ? (
        <p className='text-gray-600'>You have no messages.</p>
      ) : (
        messages.map((message) => (
          <div key={message._id} className='border-b py-4'>
            <p className='font-semibold'>{message.sender?.username}</p>
            <p className='text-gray-600'>{message.property?.name}</p>
            <p className='text-gray-800'>{message.body}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default MessagesPage;
