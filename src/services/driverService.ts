import { Driver, CreateDriverRequest, UpdateDriverRequest } from '../types/driver.js';
import { drivers, getNextId } from '../data/drivers.js';

export class DriverService {
  // Buscar todos os pilotos
  static getAllDrivers(): Driver[] {
    return drivers;
  }

  // Buscar piloto por ID
  static getDriverById(id: number): Driver | undefined {
    return drivers.find(driver => driver.id === id);
  }

  // Buscar pilotos por equipe
  static getDriversByTeam(team: string): Driver[] {
    return drivers.filter(driver => 
      driver.team.toLowerCase().includes(team.toLowerCase())
    );
  }

  // Criar novo piloto
  static createDriver(driverData: CreateDriverRequest): Driver {
    const newDriver: Driver = {
      id: getNextId(),
      name: driverData.name,
      team: driverData.team,
      nationality: driverData.nationality,
      age: driverData.age,
      championships: driverData.championships || 0,
      wins: driverData.wins || 0,
      podiums: driverData.podiums || 0
    };

    drivers.push(newDriver);
    return newDriver;
  }

  // Atualizar piloto
  static updateDriver(id: number, updateData: UpdateDriverRequest): Driver | null {
    const driverIndex = drivers.findIndex(driver => driver.id === id);
    
    if (driverIndex === -1) {
      return null;
    }

    drivers[driverIndex] = {
      ...drivers[driverIndex],
      ...updateData
    };

    return drivers[driverIndex];
  }

  // Deletar piloto
  static deleteDriver(id: number): boolean {
    const driverIndex = drivers.findIndex(driver => driver.id === id);
    
    if (driverIndex === -1) {
      return false;
    }

    drivers.splice(driverIndex, 1);
    return true;
  }

  // Buscar pilotos campeões
  static getChampions(): Driver[] {
    return drivers.filter(driver => driver.championships > 0);
  }

  // Estatísticas gerais
  static getStats() {
    const totalDrivers = drivers.length;
    const totalChampionships = drivers.reduce((sum, driver) => sum + driver.championships, 0);
    const totalWins = drivers.reduce((sum, driver) => sum + driver.wins, 0);
    const totalPodiums = drivers.reduce((sum, driver) => sum + driver.podiums, 0);

    return {
      totalDrivers,
      totalChampionships,
      totalWins,
      totalPodiums,
      averageAge: Math.round(drivers.reduce((sum, driver) => sum + driver.age, 0) / totalDrivers)
    };
  }
}