import { Request, Response } from 'express';
import * as service from '../services/employee.service';

// CREATE
export const createEmployee = async (req: Request, res: Response) => {
  const employee = await service.createEmployee(req.body);
  res.status(201).json(employee);
};

// READ ALL
export const getEmployees = async (_req: Request, res: Response) => {
  res.json(await service.getEmployees());
};

// READ BY ID
export const getEmployee = async (req: Request, res: Response) => {
  res.json(await service.getEmployeeById(Number(req.params.id)));
};

// UPDATE
export const updateEmployee = async (req: Request, res: Response) => {
  res.json(
    await service.updateEmployee(Number(req.params.id), req.body)
  );
};

// DELETE
export const deleteEmployee = async (req: Request, res: Response) => {
  await service.deleteEmployee(Number(req.params.id));
  res.json({ message: 'Employee deleted (soft)' });
};

