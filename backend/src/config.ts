import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

export const {
  PORT = 3000,
  DB_ADDRESS = 'mongodb://127.0.0.1:27017/weblarek',
  UPLOAD_PATH = 'images',
  UPLOAD_PATH_TEMP = 'temp',
  ORIGIN_ALLOW = 'http://localhost:5173',
  JWT_SECRET = 'super-strong-secret',
} = process.env;

export const PUBLIC_DIR = path.join(__dirname, 'public');