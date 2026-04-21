import express from "express";
import cors from "cors";
import contactRoutes from "./routes/contactRoutes.js";

const app = express();

//middlewares
app.use(cors());
app.use(express.json());

//routes
app.use("/api", contactRoutes);

export default app;