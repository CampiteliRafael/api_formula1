export interface Driver {
  id: number;
  name: string;
  team: string;
  nationality: string;
  age: number;
  championships: number;
  wins: number;
  podiums: number;
}

export interface CreateDriverRequest {
  name: string;
  team: string;
  nationality: string;
  age: number;
  championships?: number;
  wins?: number;
  podiums?: number;
}

export interface UpdateDriverRequest {
  name?: string;
  team?: string;
  nationality?: string;
  age?: number;
  championships?: number;
  wins?: number;
  podiums?: number;
}