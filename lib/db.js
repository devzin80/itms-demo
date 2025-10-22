import mongoose from 'mongoose';
const MONGODB_URI =
    process.env.NEXT_PUBLIC_MONGODB_URI ||
    'mongodb+srv://itms_user:lUxPNwoPtlaXWlU9@cluster0.8iybe.mongodb.net/itms'
if (!MONGODB_URI) throw new Error('Define MONGODB_URI in .env.local');
let cached = global.mongoose;
if (!cached) cached = global.mongoose = { conn: null, promise: null };
export default async function dbConnect() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, { bufferCommands: false }).then(m => m);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}
