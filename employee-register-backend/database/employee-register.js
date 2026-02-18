import mongoose, { Schema } from "mongoose";

const employeeRegisterSchema = new Schema({
  name: String,
  email: String,
  password: String,
  isAdmin: Boolean,
});

const employeeRegister = mongoose.model("empRegister", employeeRegisterSchema);

export { employeeRegister };
