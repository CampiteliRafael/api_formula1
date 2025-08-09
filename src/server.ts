import Fastify from 'fastify';
import cors from '@fastify/cors';
import { driverRoutes } from './routes/driverRoutes.js';

const fastify = Fastify({
  logger: {
    level: 'info',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true
      }
    }
  }
});

// Configurar CORS
await fastify.register(cors, {
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE']
});

// Rota de health check
fastify.get('/', async (request, reply) => {
  return {
    message: 'F1 Minimal API está funcionando! 🏎️',
    version: '1.0.0',
    endpoints: {
      drivers: '/drivers',
      health: '/health'
    }
  };
});

// Rota de health check
fastify.get('/health', async (request, reply) => {
  return {
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  };
});

// Registrar rotas dos pilotos
await fastify.register(driverRoutes);

// Middleware de tratamento de erros
fastify.setErrorHandler((error, request, reply) => {
  fastify.log.error(error);
  
  reply.status(500).send({
    success: false,
    message: 'Erro interno do servidor',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
});

// Middleware para rotas não encontradas
fastify.setNotFoundHandler((request, reply) => {
  reply.status(404).send({
    success: false,
    message: 'Rota não encontrada',
    path: request.url
  });
});

// Iniciar servidor
const start = async () => {
  try {
    const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
    const host = process.env.HOST || '0.0.0.0';
    
    await fastify.listen({ port, host });
    
    console.log(`
🏎️  F1 Minimal API está rodando!
🚀 Servidor: http://localhost:${port}
📚 Documentação: http://localhost:${port}
🏥 Health Check: http://localhost:${port}/health
    `);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();