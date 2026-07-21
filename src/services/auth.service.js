import createApiClient from "./api.service";

class AuthService {
    constructor(baseUrl = "/api/login") {
        this.api = createApiClient(baseUrl);
    }
    async login(data) {
        return (await this.api.post("/", data)).data;
    }

}
export default new AuthService();