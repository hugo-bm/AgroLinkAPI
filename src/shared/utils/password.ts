import bcrypt from 'bcrypt';
import { env } from '../../config/env';



/**
 * Hashes a plain text password.
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, env.bcryptSaltRounds);
}

/**
 * Compares plain password with hashed password.
 */
export async function comparePassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
