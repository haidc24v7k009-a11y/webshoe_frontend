import createApiClient from "./api.service";

class AdminService {
    constructor(baseUrl = "/api/") {
        this.api = createApiClient(baseUrl);
    }
    async initInportReceipt(data) {
        return (await this.api.get("/importreceipt", data)).data;
    }
}
export default new AdminService();