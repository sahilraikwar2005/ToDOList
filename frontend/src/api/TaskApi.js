import axios from "axios";

const BASE_URL = "http://localhost:5000/api/task";

export const getTasks = () => {
  return axios.get(`${BASE_URL}/get-all-task`);
};

export const createTask = (data) => {
  return axios.post(`${BASE_URL}/create`, data);
};

export const updateTask = (id, data) => {
  return axios.put(`${BASE_URL}/update-task/${id}`, data);
};

export const deleteTask = (id) => {
  return axios.delete(`${BASE_URL}/delete-task/${id}`);
};