import dotenv from "dotenv";

dotenv.config();

interface envConfig {
  PORT: string;
  DB_URL: string;
  NODE_ENV: "developmet" | "production";
}

const loadEnvVars = (): envConfig => {
  const requiredVars: string[] = ["PORT", "DB_URL", "NODE_ENV"];

  requiredVars.forEach((key) => {
    if (!process.env[key]) {
      throw new Error(`Missing required environment variable ${key}`);
    }
  });
  return {
    PORT: process.env.PORT as string,
    DB_URL: process.env.DB_URL as string,
    NODE_ENV: process.env.NODE_ENV as "developmet" | "production",
  };
};

export const envVars = loadEnvVars();
