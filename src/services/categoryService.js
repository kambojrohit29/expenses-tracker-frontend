import api from './api';

export const getCategories    = (params) => api.get('/categories', { params });
export const createCategory   = (data)   => api.post('/categories', data);
export const deleteCategory   = (id)     => api.delete(`/categories/${id}`);
