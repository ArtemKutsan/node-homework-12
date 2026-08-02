import app from './app.js';
import config from '#config/index.js';
import connectDb from '#db/index.js';

const { host, port } = config.server;

try {
  await connectDb();

  app.listen(port, host, () => {
    console.log(`Server is running at http://${host}:${port}`);
  });
} catch (error) {
  console.error('Failed to connect to MongoDB:', error.message);
  process.exit(1);
}
