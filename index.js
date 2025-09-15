
import express from "express";
import dotenv from "dotenv";
import errorHandler from "./src/middlewares/errorHandler.js";
import connectDB from "./src/config/db.js";
import authRouter from "./src/routes/authRoutes.js";
import infoRouter from "./src/routes/infoRoute.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT;
// console.log(process.env.PORT);
app.use(express.json());

app.get("/",(req, res) => {
    console.log(req.res?.res?.res);
    res.status(200).send("Application working well");
});

app.use("/api/auth", authRouter);
app.use("/api/info", infoRouter);


app.use(errorHandler);
app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
    connectDB();
});
