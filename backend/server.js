import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";
import itemRoutes from "./routes/item.js";
import userroutes from "./routes/user.js";
dotenv.config();

const app = express();
app.use('/uploads', express.static('uploads'))

app.use(express.json());
app.use(cors());

connectDB();

app.use("/", itemRoutes);
app.use("/user",userroutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
