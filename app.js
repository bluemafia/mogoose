import { connectDB } from "./utils/db.js";
import { runDemo } from "./controllers/personController.js";

const startApp = async () => {
  await connectDB();
  await runDemo();
  process.exit(0); // exit after demo
};

startApp();
