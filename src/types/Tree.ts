export type Condition = 'Sehat' | 'Sedang' | 'Rusak';

export interface TreeInput {
  treeName: string;
  species: string;
  diameterCm: number; // 0 = belum diukur
  heightM: number;    // 0 = belum diukur
  condition: Condition;
  description: string;
  latitude: number;
  longitude: number;
  photo?: string;     // data URL JPEG, boleh kosong
}

export interface Tree extends TreeInput {
  id: string;
  createdAt: number;
  updatedAt: number;
}
