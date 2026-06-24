import express from 'express';
import driverRoutes from './routes/drivers.routes';
import vehicleRoutes from './routes/vehicles.routes';

const app = express();
app.use(express.json());

app.use('/vehicles', vehicleRoutes);
app.use('/drivers', driverRoutes);

export default app;
