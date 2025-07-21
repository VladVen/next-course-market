import bcrypt from 'bcryptjs';
import credentials from 'next-auth/providers/credentials';
import google from 'next-auth/providers/google';

import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

import type { NextAuthOptions } from 'next-auth';

export const authOptions: NextAuthOptions = {
  providers: [
    credentials({
      name: 'Credentials',
      id: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        await connectDB();
        const user = await User.findOne({
          email: credentials?.email,
        }).select('+password');

        if (!user) {
          throw new Error('error.incorrect.credentials');
        }

        const passwordMatch = await bcrypt.compare(
          credentials!.password,
          user._hash,
        );

        if (!passwordMatch) {
          throw new Error('error.incorrect.credentials');
        }
        return user;
      },
    }),
    google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'google') {
        try {
          await connectDB();
          // Check if user already exists
          const existingUser = await User.findOne({ email: user.email });

          if (!existingUser) {
            // Create new user if doesn't exist
            await User.create({
              email: user.email,
              name: user.name,
              image: user.image,
            });
          }
          return true;
        } catch (error) {
          console.error('Error during Google sign in:', error);
          return false;
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role;
        session.user.id = token.sub; // sub is the user ID in the JWT token
      }
      return session;
    },
  },
  session: {
    strategy: 'jwt',
    maxAge: 60 * 60,
    updateAge: 15 * 60,
  },
  pages: {
    signIn: '/login',
  },
};
