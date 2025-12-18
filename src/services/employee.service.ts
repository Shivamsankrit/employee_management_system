import { prisma } from '../prisma';

export const createEmployee = (data: any) => {
  return prisma.employee.create({ data });
};

export const getEmployees = () => {
  return prisma.employee.findMany();
};

export const getEmployeeById = (id: number) => {
  return prisma.employee.findUnique({
    where: { id },
  });
};

export const updateEmployee = (id: number, data: any) => {
  return prisma.employee.update({
    where: { id },
    data,
  });
};

export const deleteEmployee = (id: number) => {
  return prisma.employee.delete({
    where: { id },
  });
};

