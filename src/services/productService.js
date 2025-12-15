import api from "./api";

export default {
  async getAll() {
    const response = await api.get("/products");
    return response.data;
  },

  async getOne(id) {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  async create(data) {
    const response = await api.post("/products", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  async update(id, data) {
    // Add _method for Laravel to treat POST as PUT
    data.append("_method", "PUT");
    const response = await api.post(`/products/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  async delete(id) {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};
