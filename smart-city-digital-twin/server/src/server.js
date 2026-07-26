require("dotenv").config();

console.log("Mongo URI:", process.env.MONGODB_URI);

const app = require("./app");
const connectMongoDB = require("./database/mongodb");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectMongoDB();

  app.listen(PORT, () => {
    console.log(`Smart City Server running on port ${PORT}`);
  });
};

startServer();