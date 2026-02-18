import { Employee } from "../database/employee.js";

async function createEmployee(data) {
  const model = new Employee({
    ...data,
  });
  await model.save();
  return model.toObject();
}

async function getEmployees() {
  const model = await Employee.find();
  return model.map((item) => item.toObject());
}

async function getEmployeeById(id) {
  const model = await Employee.findById(id);
  return model.toObject();
}

async function updateEmployee(id, data) {
  await Employee.findByIdAndUpdate({ _id: id }, data);
}

async function deleteEmployee(id) {
  await Employee.findByIdAndDelete(id);
}

export {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
};
