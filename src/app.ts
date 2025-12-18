import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import employeeRoutes from './routes/employee.routes';

const app: Application = express();

app.use(cors());
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('Employee Management System API is running...');
});

app.use('/api/employees', employeeRoutes);

export default app;
