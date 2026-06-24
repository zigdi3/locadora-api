import express from 'express';
import assignmentRoutes from './routes/assignments.routes';
import driverRoutes from './routes/drivers.routes';
import vehicleRoutes from './routes/vehicles.routes';

const app = express();
app.use(express.json());

app.use('/vehicles', vehicleRoutes);
app.use('/drivers', driverRoutes);
app.use('/assignments', assignmentRoutes);


export default app;
