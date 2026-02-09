import swaggerJSDoc from 'swagger-jsdoc';
import path from 'path';

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'AgroLink API',
      description:
        'REST API for managing agricultural suppliers. Technical challenge project.',
      version: '1.0.0',
      contact: {
        name: 'Hugo Batalha Moreno'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000/api/v1',
        description: 'API v1 - Devlopment'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: [
    path.resolve(__dirname, '../routes/**/*.js'),
    path.resolve(__dirname, '../routes/**/*.ts')
  ]
});
