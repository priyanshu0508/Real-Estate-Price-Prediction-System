import axios from 'axios';

// Use relative URL — Vite proxy will forward /api calls to the backend Docker service
const API_URL = '/api/v1';

export interface PropertyData {
  area: number;
  bedrooms: number;
  bathrooms: number;
  age: number;
  location: string;
  property_type: string;
}

export const predictPrice = async (data: PropertyData) => {
  const response = await axios.post(`${API_URL}/predict`, data);
  return response.data;
};
