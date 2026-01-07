import { Router } from "express";
import exampleRoutes from "./example.routes.js";

const router = Router();

// Register your routes here
router.use("/examples", exampleRoutes);

// Add more routes as needed:
// router.use('/users', userRoutes);
// router.use('/products', productRoutes);

export default router;
