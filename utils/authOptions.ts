import { NextAuthOptions } from 'next-auth';
import GoogleProvider, { type GoogleProfile } from 'next-auth/providers/google';
import connectToDB from '@/config/database';
import User from '@/models/Users';

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: 'consent',
          access_type: 'offline',
          response_type: 'code',
        },
      },
    }),
  ],
  debug: true,
  callbacks: {
    async signIn({ profile }) {
      console.log('SignIn callback invoked with profile:', profile);
      
      // Stop execution early if profile data is missing
      if (!profile) return false;

      await connectToDB();
      console.log('Database connection established');
      
      try {
        const userEmail = profile.email;
        // Only Google is configured, so the raw OAuth profile is a GoogleProfile
        const { name, picture } = profile as GoogleProfile;
        const userName = name || '';
        const userPicture = picture || '';

        // Check if user already exists
        const userExists = await User.findOne({ email: userEmail });
        console.log('User exists:', userExists);

        // If not, create a new user
        if (!userExists) {
          await User.create({
            email: userEmail,
            username: userName
              .slice(0, 20)
              .replace(/\s+/g, '') // Strips all whitespace globally
              .toLowerCase(),
            image: userPicture,
          });
        }
        return true;
      } catch (error) {
        console.log('Error checking or creating user:', error);
        return false;
      }
    },
    async session({ session }) {
      // Connect to the DB to ensure sessionUser can be queried reliably
      await connectToDB();
      
      const sessionUser = await User.findOne({ email: session.user?.email });
      if (sessionUser && session.user) {
        session.user.id = sessionUser._id.toString();
      }
      return session;
    },
  },
};
