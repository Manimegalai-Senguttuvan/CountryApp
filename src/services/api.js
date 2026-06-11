import axios from "axios";

const BASE_URL = "https://restcountries.com/v3.1/all?fields=name,flags,capital,cca3,region";

export const getAllCountries = async () => {
  const res = await axios.get(`${BASE_URL}/all`);
  return res.data;
};

export const searchCountries = async (name) => {
  try {
    const res = await axios.get(`${BASE_URL}/name/${name}`);
    return res.data;
  } catch {
    return [];
  }
};