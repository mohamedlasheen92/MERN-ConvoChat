import mongoose from "mongoose";

export const dbConnection = () =>
  mongoose.connect(process.env.MONGO_URI)
    .then(({ connection }) => {
      console.log(`Connected on DB Successfully: ${connection.name}, ${connection.host}`);
    })
    .catch((reason) => {
      console.log(`Failed connection on DB: ${reason}`);
      process.exit(1);
    })