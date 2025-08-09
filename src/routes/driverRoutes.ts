import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { DriverService } from '../services/driverService.js';
import { CreateDriverRequest, UpdateDriverRequest } from '../types/driver.js';

interface GetDriverParams {
  id: string;
}

interface GetDriversByTeamQuery {
  team: string;
}

export async function driverRoutes(fastify: FastifyInstance) {
  // GET /drivers - Buscar todos os pilotos
  fastify.get('/drivers', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const drivers = DriverService.getAllDrivers();
      return reply.code(200).send({
        success: true,
        data: drivers,
        count: drivers.length
      });
    } catch (error) {
      return reply.code(500).send({
        success: false,
        message: 'Erro interno do servidor'
      });
    }
  });

  // GET /drivers/:id - Buscar piloto por ID
  fastify.get<{ Params: GetDriverParams }>('/drivers/:id', async (request, reply) => {
    try {
      const { id } = request.params;
      const driverId = parseInt(id);

      if (isNaN(driverId)) {
        return reply.code(400).send({
          success: false,
          message: 'ID deve ser um número válido'
        });
      }

      const driver = DriverService.getDriverById(driverId);

      if (!driver) {
        return reply.code(404).send({
          success: false,
          message: 'Piloto não encontrado'
        });
      }

      return reply.code(200).send({
        success: true,
        data: driver
      });
    } catch (error) {
      return reply.code(500).send({
        success: false,
        message: 'Erro interno do servidor'
      });
    }
  });

  // GET /drivers/team/:team - Buscar pilotos por equipe
  fastify.get<{ Querystring: GetDriversByTeamQuery }>('/drivers/search', async (request, reply) => {
    try {
      const { team } = request.query;

      if (!team) {
        return reply.code(400).send({
          success: false,
          message: 'Parâmetro team é obrigatório'
        });
      }

      const drivers = DriverService.getDriversByTeam(team);

      return reply.code(200).send({
        success: true,
        data: drivers,
        count: drivers.length
      });
    } catch (error) {
      return reply.code(500).send({
        success: false,
        message: 'Erro interno do servidor'
      });
    }
  });

  // GET /drivers/champions - Buscar apenas campeões
  fastify.get('/drivers/champions', async (request, reply) => {
    try {
      const champions = DriverService.getChampions();
      return reply.code(200).send({
        success: true,
        data: champions,
        count: champions.length
      });
    } catch (error) {
      return reply.code(500).send({
        success: false,
        message: 'Erro interno do servidor'
      });
    }
  });

  // GET /drivers/stats - Estatísticas gerais
  fastify.get('/drivers/stats', async (request, reply) => {
    try {
      const stats = DriverService.getStats();
      return reply.code(200).send({
        success: true,
        data: stats
      });
    } catch (error) {
      return reply.code(500).send({
        success: false,
        message: 'Erro interno do servidor'
      });
    }
  });

  // POST /drivers - Criar novo piloto
  fastify.post<{ Body: CreateDriverRequest }>('/drivers', async (request, reply) => {
    try {
      const { name, team, nationality, age, championships, wins, podiums } = request.body;

      // Validações básicas
      if (!name || !team || !nationality || !age) {
        return reply.code(400).send({
          success: false,
          message: 'Campos obrigatórios: name, team, nationality, age'
        });
      }

      if (age < 18 || age > 50) {
        return reply.code(400).send({
          success: false,
          message: 'Idade deve estar entre 18 e 50 anos'
        });
      }

      const newDriver = DriverService.createDriver({
        name,
        team,
        nationality,
        age,
        championships,
        wins,
        podiums
      });

      return reply.code(201).send({
        success: true,
        message: 'Piloto criado com sucesso',
        data: newDriver
      });
    } catch (error) {
      return reply.code(500).send({
        success: false,
        message: 'Erro interno do servidor'
      });
    }
  });

  // PUT /drivers/:id - Atualizar piloto
  fastify.put<{ Params: GetDriverParams; Body: UpdateDriverRequest }>('/drivers/:id', async (request, reply) => {
    try {
      const { id } = request.params;
      const driverId = parseInt(id);

      if (isNaN(driverId)) {
        return reply.code(400).send({
          success: false,
          message: 'ID deve ser um número válido'
        });
      }

      const updateData = request.body;

      // Validação de idade se fornecida
      if (updateData.age && (updateData.age < 18 || updateData.age > 50)) {
        return reply.code(400).send({
          success: false,
          message: 'Idade deve estar entre 18 e 50 anos'
        });
      }

      const updatedDriver = DriverService.updateDriver(driverId, updateData);

      if (!updatedDriver) {
        return reply.code(404).send({
          success: false,
          message: 'Piloto não encontrado'
        });
      }

      return reply.code(200).send({
        success: true,
        message: 'Piloto atualizado com sucesso',
        data: updatedDriver
      });
    } catch (error) {
      return reply.code(500).send({
        success: false,
        message: 'Erro interno do servidor'
      });
    }
  });

  // DELETE /drivers/:id - Deletar piloto
  fastify.delete<{ Params: GetDriverParams }>('/drivers/:id', async (request, reply) => {
    try {
      const { id } = request.params;
      const driverId = parseInt(id);

      if (isNaN(driverId)) {
        return reply.code(400).send({
          success: false,
          message: 'ID deve ser um número válido'
        });
      }

      const deleted = DriverService.deleteDriver(driverId);

      if (!deleted) {
        return reply.code(404).send({
          success: false,
          message: 'Piloto não encontrado'
        });
      }

      return reply.code(200).send({
        success: true,
        message: 'Piloto deletado com sucesso'
      });
    } catch (error) {
      return reply.code(500).send({
        success: false,
        message: 'Erro interno do servidor'
      });
    }
  });
}