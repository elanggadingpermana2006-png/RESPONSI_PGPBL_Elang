import { Condition, TreeInput } from '../types/Tree';

export interface TreeFormValues {
  treeName: string;
  species: string;
  diameterCm: string;
  heightM: string;
  condition: Condition;
  description: string;
  latitude: string;
  longitude: string;
  photo: string;
}

export const emptyForm: TreeFormValues = {
  treeName: '', species: '', diameterCm: '', heightM: '',
  condition: 'Sehat', description: '', latitude: '', longitude: '', photo: '',
};

export function toFormValues(t: TreeInput): TreeFormValues {
  return {
    treeName: t.treeName,
    species: t.species,
    diameterCm: t.diameterCm ? String(t.diameterCm) : '',
    heightM: t.heightM ? String(t.heightM) : '',
    condition: t.condition,
    description: t.description,
    latitude: String(t.latitude),
    longitude: String(t.longitude),
    photo: t.photo ?? '',
  };
}

// Menerima desimal dengan titik atau koma. Kosong/tidak valid = NaN.
const toNumber = (text: string) =>
  text.trim() === '' ? NaN : Number(text.trim().replace(',', '.'));

export function validateTree(
  v: TreeFormValues,
): { data: TreeInput } | { error: string } {
  if (!v.treeName.trim() || !v.species.trim()) {
    return { error: 'Nama pohon dan jenis wajib diisi.' };
  }
  const latitude = toNumber(v.latitude);
  const longitude = toNumber(v.longitude);
  if (!(latitude >= -90 && latitude <= 90)) {
    return { error: 'Latitude wajib berupa angka -90 sampai 90.' };
  }
  if (!(longitude >= -180 && longitude <= 180)) {
    return { error: 'Longitude wajib berupa angka -180 sampai 180.' };
  }
  const diameterCm = v.diameterCm.trim() ? toNumber(v.diameterCm) : 0;
  const heightM = v.heightM.trim() ? toNumber(v.heightM) : 0;
  if (v.diameterCm.trim() && !(diameterCm > 0)) {
    return { error: 'Diameter harus angka lebih dari 0.' };
  }
  if (v.heightM.trim() && !(heightM > 0)) {
    return { error: 'Tinggi harus angka lebih dari 0.' };
  }
  return {
    data: {
      treeName: v.treeName.trim(),
      species: v.species.trim(),
      diameterCm,
      heightM,
      condition: v.condition,
      description: v.description.trim(),
      latitude,
      longitude,
      photo: v.photo,
    },
  };
}
