# Platoo MVP

A food-first social platform combining Instagram-style discovery with creator subscriptions (Patreon/OnlyFans model).

## Tech Stack

- **Frontend**: React Native (Expo)
- **Backend**: Supabase (Auth, Database, Storage)
- **Payments**: Stripe Connect
- **Language**: TypeScript

## Features

- 🔐 Authentication (Email/Password)
- 📱 Discover Feed (Reels-style vertical scroll)
- 🏠 Home Feed (Instagram-style with free & premium posts)
- 📸 Create Posts (Image/Video with free/premium toggle)
- 👤 User & Creator Profiles
- 💳 Subscriptions Management
- 🔍 Search (Creators, Posts)
- 🎨 Modern UI matching Figma designs

## Prerequisites

- Node.js (v20.11.1 or higher recommended)
- npm or yarn
- Expo CLI
- Supabase account
- Stripe account (for payments)

## Setup

1. **Clone and install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your:
   - Supabase URL and anon key
   - Stripe publishable key

3. **Set up Supabase**
   
   Create the following tables in your Supabase database:

   ```sql
   -- Users table
   CREATE TABLE users (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     email TEXT UNIQUE NOT NULL,
     username TEXT UNIQUE NOT NULL,
     full_name TEXT,
     avatar_url TEXT,
     bio TEXT,
     is_creator BOOLEAN DEFAULT false,
     subscription_price DECIMAL(10,2),
     stripe_account_id TEXT,
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );

   -- Posts table
   CREATE TABLE posts (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     creator_id UUID REFERENCES users(id) ON DELETE CASCADE,
     media_url TEXT NOT NULL,
     media_type TEXT CHECK (media_type IN ('image', 'video')) NOT NULL,
     caption TEXT,
     is_premium BOOLEAN DEFAULT false,
     likes_count INTEGER DEFAULT 0,
     comments_count INTEGER DEFAULT 0,
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );

   -- Subscriptions table
   CREATE TABLE subscriptions (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     subscriber_id UUID REFERENCES users(id) ON DELETE CASCADE,
     creator_id UUID REFERENCES users(id) ON DELETE CASCADE,
     stripe_subscription_id TEXT UNIQUE NOT NULL,
     status TEXT CHECK (status IN ('active', 'canceled', 'past_due')) NOT NULL,
     current_period_end TIMESTAMP NOT NULL,
     created_at TIMESTAMP DEFAULT NOW()
   );

   -- Follows table
   CREATE TABLE follows (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
     following_id UUID REFERENCES users(id) ON DELETE CASCADE,
     created_at TIMESTAMP DEFAULT NOW(),
     UNIQUE(follower_id, following_id)
   );
   ```

   Create a storage bucket named `media` in Supabase Storage.

4. **Set up Row Level Security (RLS)**
   
   Enable RLS on all tables and create policies as needed for your use case.

5. **Run the app**
   ```bash
   npm start
   ```

   Then press:
   - `i` for iOS simulator
   - `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

## Project Structure

```
platoo-mvp/
├── src/
│   ├── screens/          # Screen components
│   ├── components/       # Reusable components
│   ├── navigation/       # Navigation setup
│   ├── services/         # API services (Supabase, Stripe)
│   ├── types/            # TypeScript types
│   ├── constants/        # Constants (colors, config)
│   └── utils/            # Utility functions
├── App.tsx               # Root component
└── package.json
```

## Key Features Implementation

### Authentication
- Email/password signup and login
- Persistent sessions via Supabase Auth
- Role selection (User vs Creator)

### Content Discovery
- **Discover Feed**: Vertical scroll with trending creators and popular dishes
- **Home Feed**: Posts from followed creators, with premium content locked

### Creator Features
- Post creation (image/video)
- Free vs Premium content toggle
- Subscription price setting
- Earnings tracking

### User Features
- Follow creators
- Subscribe to premium content
- View subscriptions
- Search creators and posts

## Stripe Integration

The Stripe integration requires backend implementation:

1. **Backend API endpoints needed:**
   - Create subscription
   - Cancel subscription
   - Handle webhooks
   - Stripe Connect onboarding for creators

2. **Client-side:**
   - Stripe publishable key configuration
   - Subscription UI (already implemented)
   - Payment flow (requires backend)

## Database Schema

See the SQL above for the database schema. Key relationships:
- Users can create Posts
- Users can Subscribe to Creators
- Users can Follow other Users
- Posts can be Free or Premium

## Environment Variables

Required environment variables (in `.env`):
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY`

## Development

- The app uses TypeScript for type safety
- Navigation is handled by React Navigation
- State management can be added (Redux, Zustand, etc.) if needed
- Dark mode support is ready (colors defined)

## Next Steps

1. Implement backend API for Stripe subscriptions
2. Add real-time features (Supabase Realtime)
3. Implement video playback (expo-av)
4. Add push notifications
5. Implement comments and likes functionality
6. Add recipe creation flow
7. Set up analytics

## License

Private - All rights reserved
