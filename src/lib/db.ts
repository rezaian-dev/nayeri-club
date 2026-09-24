// 🗄️ MongoDB client and database handle (one client per process).
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI is not set. Add it to .env.local.");
}

// Reuse one client across hot reloads in development.
const globalForMongo = globalThis as typeof globalThis & { mongoClient?: MongoClient };

export const mongoClient = globalForMongo.mongoClient ?? new MongoClient(uri);
if (process.env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = mongoClient;
}

/** Database named in MONGODB_URI. */
export const db = mongoClient.db();
