import express from "express";
const employeeRouter = express.Router();
import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} from "../handlers/employee-handler.js";

employeeRouter.post("/", async (req, res) => {
  try {
    const model = await createEmployee(req.body);
    res
      .status(201)
      .json({ message: "Record created successfully!", data: model });
  } catch (error) {
    console.log("Error while creating record", error);
    res
      .status(500)
      .json({ message: "Error while creating record", err: error });
  }
});

employeeRouter.get("/", async (req, res) => {
  try {
    const model = await getEmployees();
    res
      .status(200)
      .json({ message: "Records fetched successfully!", data: model });
  } catch (error) {
    console.log("Error while fetching records", error);
    res
      .status(500)
      .json({ message: "Error while fetching records", err: error });
  }
});

employeeRouter.get("/:id", async (req, res) => {
  try {
    const model = await getEmployeeById(req.params["id"]);
    res
      .status(200)
      .json({ message: "Record fetched successfully!", data: model });
  } catch (error) {
    console.log("Error while fetching record", error);
    res
      .status(500)
      .json({ message: "Error while fetching record", err: error });
  }
});

employeeRouter.put("/:id", async (req, res) => {
  try {
    const model = await updateEmployee(req.params["id"], req.body);
    res
      .status(200)
      .json({ message: "Record updated successfully!", data: req.body });
  } catch (error) {
    console.log("Error while updating record", error);
    res
      .status(500)
      .json({ message: "Error while updating record", err: error });
  }
});

employeeRouter.delete("/:id", async (req, res) => {
  try {
    const model = await deleteEmployee(req.params["id"]);
    res
      .status(200)
      .json({ message: "Record deleted successfully!", data: req.params["id"] });
  } catch (error) {
    console.log("Error while deleted record", error);
    res
      .status(500)
      .json({ message: "Error while deleting record", err: error });
  }
});

export { employeeRouter };
