/* eslint-disable no-console */
import mongoose from "mongoose";
import type { Server } from "http";
import app from "./app.js";
import { envVars } from "./app/config/env.js";

let server: Server;

const startServer = async () => {
  try {
    console.log(envVars.NODE_ENV);
    await mongoose.connect(envVars.DB_URL);

    console.log("Connected to MongoDB");
    server = app.listen(envVars.PORT, () => {
      console.log(`Server is running on port ${envVars.PORT}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
  }
};

startServer();

process.on("unhandledRejection", () => {
  console.log("Unhandled Rejection detected... Server Shutting Down...");

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }

  process.exit(1);
});

process.on("uncaughtException", () => {
  console.log("Unhandled Exception detected... Server Shutting Down...");

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }

  process.exit(1);
});

process.on("unhandledRejection", () => {
  console.log("Unhandled Rejection detected... Server Shutting Down...");

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.on("unhandledRejection", () => {
    console.log("Unhandled Rejection detected... Server Shutting Down...");

    if (server) {
      server.close(() => {
        process.exit(1);
      });
    }

    process.exit(1);
  });
  process.exit(1);
});
