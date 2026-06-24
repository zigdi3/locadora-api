import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Locadora API',
      version: '1.0.0',
      description: 'Vehicle rental management API',
    },
    servers: [{ url: '/', description: 'Local' }],
  },
  apis: ['./src/api/routes/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);