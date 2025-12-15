import api from "./api";

export default {
  async getAll() {
    const response = await api.get("/payments");
    return response.data;
  },

  async getOne(id) {
    const response = await api.get(`/payments/${id}`);
    return response.data;
  },

  async create(data) {
    const response = await api.post("/payments", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  async update(id, data) {
    const response = await api.post(`/payments/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  async delete(id) {
    const response = await api.delete(`/payments/${id}`);
    return response.data;
  },
};
