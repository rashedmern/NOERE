import { Router } from "express";
import { getHealth } from "../controllers/health.controller";

export const apiRouter = Router();

apiRouter.get("/health", getHealth);

// Planned feature route mounts for upcoming backend phase:
// apiRouter.use("/collections", collectionsRouter);
// apiRouter.use("/products", productsRouter);
// apiRouter.use("/wishlist", wishlistRouter);
// apiRouter.use("/cart", cartRouter);
// apiRouter.use("/auth", authRouter);
