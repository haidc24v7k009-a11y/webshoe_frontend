import createApiClient from "./api.service";
class ShoreService {
    constructor(baseUrl = "/api/shoes") {
        this.api = createApiClient(baseUrl);
    }
    async getAll() {
        return (await this.api.get("/")).data;
    }
    async create(data) {
        return (await this.api.post("/", data)).data;
    }
    async deleteAll() {
        return (await this.api.delete("/")).data;
    }
    async get(id) {
        return (await this.api.get(`/${id}`)).data;
    }
    async update(id, data) {
        return (await this.api.put(`/${id}`, data)).data;
    }
    async delete(id) {
        return (await this.api.delete(`/${id}`)).data;
    }
    async getProductDetail(id) {

        return (await this.api.get(`/${id}`)).data;

    }
    async addToCart(data) {

        return await this.api.post("/cart", data);

    }



}
export default new ShoreService();
