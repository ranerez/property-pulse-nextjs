import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/utils/authOptions';

export const getSessionUser = async () => {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    console.error('No session or user found');
    return null;
  }
  return { user: session.user, userId: session.user.id };
};
