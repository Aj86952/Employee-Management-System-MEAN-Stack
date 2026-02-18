// import mongodb from "mongodb";
import { mongoose, Schema } from "mongoose";

const employeeSchema = new Schema({
  name: String,
  email: String,
  phone: Number,
  department: String,
});

const Employee = mongoose.model("employees", employeeSchema);

export { Employee };
