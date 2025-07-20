import { createClient } from 'redis';

const redisClient = createClient({
  username: process.env.REDIS_USER_NAME,
  password: process.env.REDIS_USER_PASSWORD,
  socket: {
    host: process.env.REDIS_HOST as string,
    port: process.env.REDIS_PORT as unknown as number,
  },
});

redisClient.on('error', err => console.error('Redis Client Error', err));

redisClient.connect();

export default redisClient;
