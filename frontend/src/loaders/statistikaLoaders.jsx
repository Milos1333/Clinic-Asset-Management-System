import {
  getStatistikaStatusaSredstava,
  getTopIstorijaPoSredstvu,
  getTopKolicinaSredstva,
  getTopNabavnaVrijednost,
} from "../core/statistikaApi";

const cache = {};

const getCached = (key) => cache[key];
const setCached = (key, data) => (cache[key] = data);

async function loadWithCache(key, fetchFn) {
  const cached = getCached(key);
  if (cached) return cached;

  const data = await fetchFn();
  setCached(key, data);
  return data;
}

export const loadNabavna = ({ params }) =>
  loadWithCache(`nabavna-${params.grupaId}`, () =>
    getTopNabavnaVrijednost(params.grupaId)
  );

export const loadIstorija = ({ params }) =>
  loadWithCache(`istorija-${params.grupaId}`, () =>
    getTopIstorijaPoSredstvu(params.grupaId)
  );

export const loadStatus = ({ params }) =>
  loadWithCache(`status-${params.grupaId}`, () =>
    getStatistikaStatusaSredstava(params.grupaId)
  );

export const loadKolicina = ({ params }) =>
  loadWithCache(`kolicina-${params.grupaId}`, () =>
    getTopKolicinaSredstva(params.grupaId)
  );

export const clearAllCache = () => {
  Object.keys(cache).forEach((key) => {
    delete cache[key];
  });
};
