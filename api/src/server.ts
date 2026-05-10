import { createApp } from './app/app.js';
import { env } from './config/env.js';

const app = createApp();

app.listen(env.port, () => {
  console.log(`Server is running on http://localhost:${env.port}`);
});
