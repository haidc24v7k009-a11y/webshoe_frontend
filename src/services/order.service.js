import createApiClient from "./api.service";
class OrderService {
    constructor(baseUrl = "/api") {
        this.api = createApiClient(baseUrl);
    }

    async createOrder(data) {
        return await this.api.post("/order", data);
    }

    async getOrders() {
        return await this.api.get("/order");
    }

    async getOrderDetail(id) {
        return await this.api.get(`/order/${id}`);
    }
    async getPaymentMethods() {
        return await this.api.get("/payment-methods");
    }

}
export default new OrderService();
