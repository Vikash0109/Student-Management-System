import api from "./api";

export const getStudents = async () => {
  const { data } = await api.get("/students");
  return data;
};

export const addStudent = async (payload) => {
  const { data } = await api.post("/students", payload);
  return data;
};

export const updateStudent = async (id, payload) => {
  const { data } = await api.put(`/students/${id}`, payload);
  return data;
};

export const deleteStudent = async (id) => {
  const { data } = await api.delete(`/students/${id}`);
  return data;
};
