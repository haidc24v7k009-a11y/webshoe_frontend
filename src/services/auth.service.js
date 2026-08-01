import createApiClient from "./api.service";

class AuthService {
    constructor(baseUrl = "/api") {
        this.api = createApiClient(baseUrl);
    }
    async login(data) {
        return (await this.api.post("/login", data)).data;
    }
    async register(data) {
        return (await this.api.post("/register", data)).data;
    }
    async userInfo() {
        const response = await this.api.get("/user/profile");
        return response.data;
    }
    async updateAvatar(formData) {

        return await this.api.put(
            "/user/avatar",
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            }
        );

    }
}
export default new AuthService();