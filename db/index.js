import { MongoClient } from 'mongodb';
import config from '#config/index.js';

let database;

async function connectDb() {
  const client = new MongoClient(config.db.mongoUri);

  await client.connect();
  database = client.db();

  console.log('Connected to MongoDB');
}

export { database };
export default connectDb;
