import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { errorHandler } from '../middleware/error-handler';
import assignmentRoutes from './routes/assignments.routes';
import driverRoutes from './routes/drivers.routes';
import vehicleRoutes from './routes/vehicles.routes';
import { swaggerSpec } from './swagger';

const app = express();
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/vehicles', vehicleRoutes);
app.use('/drivers', driverRoutes);
app.use('/assignments', assignmentRoutes);
app.use(errorHandler);


export default app;
