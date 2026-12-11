import * as dotenv from 'dotenv';
import * as path from 'path';

const ENV_Name = process.env.NODE_ENV || 'prod'; 
const envFile = path.resolve(process.cwd(), 'config', 'env', `.env.${ENV_Name}`);

dotenv.config({ path: envFile});

function getEnvVariable(name: string, fallback: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`Environment variable ${name} is not defined.`);
  }
  return value;
}

function getEnvVariableAsBoolean(value: string | undefined, fallback: false): boolean {
 
  if (value === undefined) {
    return fallback;
  }
  return ['1', 'true', 'yes', 'y'].includes(value.toLowerCase());
}

export const Env = {
  BASE_URL: getEnvVariable('BASE_URL', 'https://www.jovanpro.com'),
  API_URL: getEnvVariable('API_URL', 'https://api.jovanpro.com'),
  USERNAME: getEnvVariable('USERNAME', 'default_user'),
  PASSWORD: getEnvVariable('PASSWORD', 'default_password'),
  HEADLESS: getEnvVariableAsBoolean(process.env.HEADLESS, false)
};
