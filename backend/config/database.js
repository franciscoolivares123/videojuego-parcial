import { MongoClient } from 'mongodb'
if (!process.env.MONGO_URI) throw new Error('Falta MONGO_URI en .env')
export const client = new MongoClient(process.env.MONGO_URI, { serverSelectionTimeoutMS: 7000 })
export const db = client.db(process.env.MONGO_DB || 'AH20232CP1')
