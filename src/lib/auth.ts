import { NextRequest } from 'next/server';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'arvinime2024';
const SECRET_TOKEN = process.env.AUTH_SECRET || 'arvinime-secret-token-2024';

export function validateCredentials(username: string, password: string): boolean {
  return username === ADMIN_USERNAME && password === ADMIN_PASSWORD;
}

export function generateToken(): string {
  return `${SECRET_TOKEN}-${Date.now()}`;
}

export function isValidToken(token: string): boolean {
  return token.startsWith(SECRET_TOKEN);
}

export function getAuthToken(req: NextRequest): string | null {
  const auth = req.headers.get('authorization');
  if (auth && auth.startsWith('Bearer ')) {
    return auth.substring(7);
  }
  const cookie = req.cookies.get('admin_token');
  return cookie?.value || null;
}

export function requireAuth(req: NextRequest): boolean {
  const token = getAuthToken(req);
  if (!token) return false;
  return isValidToken(token);
}
