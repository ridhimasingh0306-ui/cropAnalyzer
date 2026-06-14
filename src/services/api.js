import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 30000
});

export const analyzeSoil = (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  return api.post('/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

export const getSoils = () => api.get('/soils');
export const getSoilComparison = () => api.get('/soils/compare');
export const getCrops = () => api.get('/crops');
export const getWeather = (city = 'Delhi') => api.get(`/weather?city=${city}`);
export const getTips = () => api.get('/tips');

export default api;
