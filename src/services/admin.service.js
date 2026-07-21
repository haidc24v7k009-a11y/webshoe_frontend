import createApiClient from "./api.service";

class AdminService {
    constructor(baseUrl = "/api") {
        this.api = createApiClient(baseUrl);
    }
    async initInportReceipt(data) {
        return (await this.api.get("/import-receipt", data)).data;
    }
    async createProduct(data) {
        return (await this.api.post("/product/create", data)).data;
    }

    // async getImportReceipts() {
    //     return api.get("/import-receipts");
    // }
    async createImportReceipt(data) {

        return (await this.api.post("/import-receipt/create", data)).data;;
    }
    async confirmImportReceipt(id) {
        return (await this.api.put(`/import-receipt/${id}/confirm`).data)
    }
}
export default new AdminService();