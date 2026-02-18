import express from "express";
const authRouter = express.Router();
import { registerEmployee, loginEmployee } from "../handlers/auth-handler.js";

authRouter.post("/register", async (req, res) => {
  try {
    const model = await registerEmployee(req.body);
    res
      .status(201)
      .json({ message: "Employee registration is successful", data: model });
  } catch (error) {
    console.log("Error while registring employee", error);
    res
      .status(500)
      .json({ message: "Error while registring employee", err: error });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const model = req.body;
    if (model.email && model.password) {
      const result = await loginEmployee(model);
      if (result) {
        res
          .status(200)
          .json({ message: "User loggedin successfully", data: result });
      } else {
        res.status(400).json({ error: "Email or Password is incorrect!" });
      }
    } else {
      res
        .status(400)
        .json({ error: "Please provide valid Email and Password" });
      // console.log("Please provide valid Email and Password");
    }
  } catch (error) {
    console.log("User failed to login", error);
    res.status(500).json({ message: "User failed to login", err: error });
  }
});

export { authRouter };
