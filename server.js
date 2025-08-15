import { connectToMongoDB } from "./database.config.js";
import express from "express";
import bookRoutes from "./routes/bookRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";

connectToMongoDB();
const app = express();
app.use(express.json());

app.use("/books", bookRoutes);
app.use("/reviews", reviewRoutes);

app.listen(3000, () => console.log("Server listening on port 3000"));
