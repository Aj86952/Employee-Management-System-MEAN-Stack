import { employeeRegister } from "../database/employee-register.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

async function registerEmployee(data) {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  const model = new employeeRegister({
    name: data.name,
    email: data.email,
    password: hashedPassword,
    isAdmin: data.isAdmin,
  });
  await model.save();
  return model.toObject();
}

async function loginEmployee(data) {
  const user = await employeeRegister.findOne({ email: data.email });
  console.log("loginEmployee user", user);
  
  const isPasswordMatched = await bcrypt.compare(data.password, user.password);
  if (isPasswordMatched) {
    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
        password: user.password,
        isAdmin: user.isAdmin,
      },
      "Secrete",
      { algorithm: "HS256", expiresIn: "1h" }
    );
    return { user, token };
  } else {
    console.log("User is not Authenticated!");
  }
}

export { registerEmployee, loginEmployee };
