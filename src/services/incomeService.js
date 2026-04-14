import api from './api';

export const getIncome    = (params)   => api.get('/income', { params });
export const addIncome    = (data)     => api.post('/income', data);
export const updateIncome = (id, data) => api.put(`/income/${id}`, data);
export const deleteIncome = (id)       => api.delete(`/income/${id}`);
