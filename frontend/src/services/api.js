import axios from 'axios';

const API_BASE = '/api/items';

export const getItems = () => axios.get(API_BASE);
export const getItem = (id) => axios.get(`${API_BASE}/${id}`);
export const createItem = (item) => axios.post(API_BASE, item);
export const updateItem = (id, item) => axios.put(`${API_BASE}/${id}`, item);
export const deleteItem = (id) => axios.delete(`${API_BASE}/${id}`);
