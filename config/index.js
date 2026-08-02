import 'dotenv/config';

const config = {
  db: {
    mongoUri: process.env.MONGO_URI,
  },
  server: {
    host: process.env.HOST,
    port: Number(process.env.PORT),
  },
};

export default config;
