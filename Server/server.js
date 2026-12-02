import expenseRoutes from "./routes/expenseRoutes.js";
import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js";

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials:true }));
app.use(express.json());
dotenv.config()

connectDB();

app.use(expenseRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});