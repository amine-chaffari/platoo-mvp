// TEMPORARILY COMMENTED OUT FOR TESTING - Uncomment when Supabase is configured
// import { createClient } from '@supabase/supabase-js';
// import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../constants/config';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock Supabase client for testing
export const supabase = {
  auth: {
    signUp: async () => ({ data: { user: null }, error: null }),
    signInWithPassword: async () => ({ data: { user: null }, error: null }),
    signOut: async () => ({ error: null }),
    getUser: async () => ({ data: { user: null } }),
    getSession: async () => ({ data: { session: null } }),
  },
  from: (table: string) => ({
    select: (columns: string) => ({
      eq: () => ({
        order: () => ({
          limit: () => Promise.resolve({ data: [], error: null }),
        }),
        single: () => Promise.resolve({ data: null, error: null }),
      }),
      or: () => ({
        eq: () => ({
          limit: () => Promise.resolve({ data: [], error: null }),
        }),
      }),
      ilike: () => ({
        limit: () => Promise.resolve({ data: [], error: null }),
      }),
      order: () => ({
        limit: () => Promise.resolve({ data: [], error: null }),
      }),
      limit: () => Promise.resolve({ data: [], error: null }),
    }),
    insert: () => Promise.resolve({ data: null, error: null }),
  }),
  storage: {
    from: () => ({
      upload: () => Promise.resolve({ data: { path: '' }, error: null }),
      getPublicUrl: () => ({ data: { publicUrl: '' } }),
    }),
  },
} as any;

// Auth helpers - Mocked for testing
export const signUp = async (email: string, password: string, username: string) => {
  // const { data, error } = await supabase.auth.signUp({
  //   email,
  //   password,
  //   options: {
  //     data: {
  //       username,
  //     },
  //   },
  // });
  // return { data, error };
  console.log('Mock signUp:', { email, username });
  return { data: { user: null }, error: null };
};

export const signIn = async (email: string, password: string) => {
  // const { data, error } = await supabase.auth.signInWithPassword({
  //   email,
  //   password,
  // });
  // return { data, error };
  console.log('Mock signIn:', { email });
  return { data: { user: null }, error: null };
};

export const signOut = async () => {
  // const { error } = await supabase.auth.signOut();
  // return { error };
  console.log('Mock signOut');
  return { error: null };
};

export const getCurrentUser = async () => {
  // const { data: { user } } = await supabase.auth.getUser();
  // return user;
  console.log('Mock getCurrentUser');
  return null;
};

export const getSession = async () => {
  // const { data: { session } } = await supabase.auth.getSession();
  // return session;
  console.log('Mock getSession');
  return null;
};
