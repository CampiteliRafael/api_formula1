import { Driver } from '../types/driver.js';

// Dados simulados dos pilotos da Fórmula 1
export let drivers: Driver[] = [
  {
    id: 1,
    name: "Max Verstappen",
    team: "Red Bull Racing",
    nationality: "Dutch",
    age: 26,
    championships: 3,
    wins: 54,
    podiums: 98
  },
  {
    id: 2,
    name: "Lewis Hamilton",
    team: "Mercedes",
    nationality: "British",
    age: 39,
    championships: 7,
    wins: 103,
    podiums: 197
  },
  {
    id: 3,
    name: "Charles Leclerc",
    team: "Ferrari",
    nationality: "Monégasque",
    age: 26,
    championships: 0,
    wins: 5,
    podiums: 29
  },
  {
    id: 4,
    name: "Lando Norris",
    team: "McLaren",
    nationality: "British",
    age: 24,
    championships: 0,
    wins: 1,
    podiums: 13
  },
  {
    id: 5,
    name: "Oscar Piastri",
    team: "McLaren",
    nationality: "Australian",
    age: 23,
    championships: 0,
    wins: 2,
    podiums: 8
  }
];

// Função para gerar próximo ID
export const getNextId = (): number => {
  return Math.max(...drivers.map(d => d.id)) + 1;
};