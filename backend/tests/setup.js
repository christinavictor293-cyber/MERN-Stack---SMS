import mongoose from "mongoose";

// Connect to MongoDB test database
export const connectTestDB = async () => {

  const mongoURL = process.env.MONGO_URL;

  if (!mongoURL) {
    throw new Error("MONGO_URL is missing");
  }

  await mongoose.connect(mongoURL, {
    serverSelectionTimeoutMS: 10000
  });

  console.log("Test database connected");
};

// Clear test data before each test
export const clearTestDB = async () => {
  await mongoose.connection.dropDatabase();
};

// Disconnect after all tests
export const closeTestDB = async () => {
  await mongoose.disconnect();
  console.log("Test database disconnected");
};