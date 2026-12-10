import cors from "cors";
import express from "express";
import { env } from "./config/env";
import { errorHandler } from "./middleware/errorHandler";
import { apiRouter } from "./routes";

const app = express();

app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json());

app.use("/api", apiRouter);
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`NOÉRÉ API listening on http://localhost:${env.port}`);
});
