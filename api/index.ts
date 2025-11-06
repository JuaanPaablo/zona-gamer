import serverless from "serverless-http";
import { createServer } from "../server";

// Create Express app instance
const app = createServer();

// Convert Express app to Vercel serverless function
export default serverless(app);

