'use client';
import { useState } from 'react';
import markMessageAsRead from '@/app/actions/markMessageAsRead';
import { toast } from 'react-toastify';
import deleteMessage from '@/app/actions/deleteMessage';
import { useGlobalContext } from '@/context/GlobalContext';

type MessageCardProps = {
  message: {
    _id: string;
    read: boolean;
    property?: { name?: string } | null;
    sender?: { username?: string } | null;
    body: string;
    email: string;
    phone?: string;
    createdAt: string | Date;
  };
};

const MessageCard = ({ message }: MessageCardProps) => {
  const { setUnreadCount } = useGlobalContext();
  const [isRead, setIsRead] = useState(message.read);

  const handleMarkAsRead = async () => {
    try {
      const updatedReadStatus = await markMessageAsRead(message._id);
      setIsRead(updatedReadStatus);
      toast.success(
        `Message marked as ${updatedReadStatus ? 'read' : 'unread'}`,
      );
      setUnreadCount((prevCount) =>
        updatedReadStatus ? prevCount - 1 : prevCount + 1,
      );
    } catch (error) {
      console.error('Error marking message as read:', error);
      toast.error('Failed to mark message as read');
    }
  };

  const handleDeleteMessage = async () => {
    try {
      await deleteMessage(message._id);
      toast.success('Message deleted successfully');
      setUnreadCount((prevCount) =>
        isRead ? prevCount : prevCount - 1,
      );
    } catch (error) {
      console.error('Error deleting message:', error);
      toast.error('Failed to delete message');
    }
  };

  return (
    <div className='space-y-4'>
      <div className='relative bg-white p-4 rounded-md shadow-md border border-gray-200 m-4'>
        {!isRead && (
          <div className='absolute top-2 right-2 rounded-md bg-yellow-500 text-white px-2 py-2'>
            New
          </div>
        )}
        <h2 className='text-xl mb-4'>
          <span className='font-bold'>Property Inquiry:</span>
          {message.property?.name}
        </h2>
        <p className='text-gray-700'>{message.body}</p>

        <ul className='mt-4'>
          <li>
            <strong>Name:</strong> {message.sender?.username}
          </li>

          <li>
            <strong>Reply Email:</strong>
            <a href={`mailto:${message.email}`} className='text-blue-500'>
              {message.email}
            </a>
          </li>
          <li>
            <strong>Reply Phone:</strong>
            <a href={`tel:${message.phone}`} className='text-blue-500'>
              {message.phone}
            </a>
          </li>
          <li>
            <strong>Received:</strong>{' '}
            {new Date(message.createdAt).toLocaleString()}
          </li>
        </ul>
        <button
          className='mt-4 mr-3 bg-blue-500 text-white py-1 px-3 rounded-md cursor-pointer'
          onClick={handleMarkAsRead}
        >
          {isRead ? 'Mark As Unread' : 'Mark As Read'}
        </button>
        <button
          className='mt-4 bg-red-500 text-white py-1 px-3 rounded-md cursor-pointer'
          onClick={handleDeleteMessage}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default MessageCard;
