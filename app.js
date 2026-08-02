import express from 'express';
import v1Router from '#api/v1/router.js';

const app = express();

app.use(express.json());
app.use('/', v1Router);

export default app;
