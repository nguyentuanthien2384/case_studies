import express, { Request, Response } from "express";
import "dotenv/config";

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});