import mongoose from 'mongoose';

const DATABASE_NAME = 'MargusDB';
const MAX_CONNECTION_ATTEMPTS = 3;
const RETRY_DELAY_MS = 2000;

const wait = (duration) =>
  new Promise((resolve) => {
    setTimeout(resolve, duration);
  });

export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const mongoUri = process.env.MONGODB_URI?.trim();
  if (!mongoUri) {
    throw new Error('MONGODB_URI is required');
  }

  let mongoHost;
  try {
    mongoHost = new URL(mongoUri).hostname;
  } catch {
    throw new Error('MONGODB_URI is invalid');
  }

  if (
    process.env.NODE_ENV === 'production' &&
    ['localhost', '127.0.0.1', '::1'].includes(mongoHost)
  ) {
    throw new Error('Local MongoDB URIs are not allowed in production');
  }

  let lastError;

  for (let attempt = 1; attempt <= MAX_CONNECTION_ATTEMPTS; attempt += 1) {
    try {
      const conn = await mongoose.connect(mongoUri, {
        dbName: DATABASE_NAME,
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
        socketTimeoutMS: 45000,
        retryWrites: true,
      });

      if (conn.connection.name !== DATABASE_NAME) {
        throw new Error(
          `Expected MongoDB database ${DATABASE_NAME}, but connected to ${conn.connection.name}`
        );
      }

      console.log(`MongoDB connected to ${conn.connection.name}`);
      return conn;
    } catch (error) {
      lastError = error;
      if (attempt < MAX_CONNECTION_ATTEMPTS) {
        console.warn(
          `MongoDB connection attempt ${attempt} failed; retrying in ${RETRY_DELAY_MS}ms`
        );
        await wait(RETRY_DELAY_MS);
      }
    }
  }

  throw lastError;
};