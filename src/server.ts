import '@explita/env-loader/auto/watch';
import app from './app.js';
import { HTTP_PORT } from './lib/env.js';

app.listen(HTTP_PORT, () => {
  console.log(`Server is running on http://localhost:${HTTP_PORT}`);
});
