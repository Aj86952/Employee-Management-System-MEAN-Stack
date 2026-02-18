import express from "express";
// import mongodb from "mongodb";
import mongoose from "mongoose";
import cors from "cors";
import { employeeRouter } from "./routes/employee-routes.js";
import { authRouter } from "./routes/auth-routes.js";
import { isAuthenticated, isAdmin } from "./middlewares/auth-middleware.js";
const app = express();
const port = 3000;

async function connectDb() {
  await mongoose.connect(`mongodb://localhost:27017`, {
    dbName: "EmployeeDb",
  });
}
connectDb().catch((err) => {
  console.log("Error while connecting DB", err);
});

app.use(cors());
app.use(express.json());
// app.use("/employee", isAuthenticated, isAdmin, employeeRouter);
app.use("/employee", isAuthenticated, employeeRouter);
app.use("/auth", authRouter);

app.get("/", (req, res) => {
  console.log("Server is created!");
});
app.listen(port, () => {
  console.log(`Server is running on port ${port}!`);
});
