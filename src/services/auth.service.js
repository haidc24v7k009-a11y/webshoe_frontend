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
    // Shipping Address

    getShippingAddresses() {
        return this.api.get("/shipping-address");
    }

    createShippingAddress(data) {
        return this.api.post("/shipping-address", data);
    }

    updateShippingAddress(id, data) {
        return this.api.put(`/shipping-address/${id}`, data);
    }

    deleteShippingAddress(id) {
        return this.api.delete(`/shipping-address/${id}`);
    }

    setDefaultShippingAddress(id) {
        return this.api.put(`/shipping-address/${id}/default`);
    }

    async calculateShippingFee(shipping_address_id) {

        return await this.api.post(
            "/shipping/fee",
            {
                shipping_address_id
            }
        );

    }

    // Location

    getProvinces() {
        return this.api.get("/location/provinces");
    }

    getDistricts(province_id) {
        return this.api.post("/location/districts", {
            province_id
        });
    }

    getWards(district_id) {
        return this.api.post("/location/wards", {
            district_id
        });
    }

    //------------CART------------//

    async getCart() {
        return await this.api.get("/cart");
    }

    async updateCart(id, data) {
        return await this.api.put(`/cart/${id}`, data);
    }

    async deleteCart(id) {
        return await this.api.delete(`/cart/${id}`);
    }
    async getPaymentMethods() {
        return await this.api.get("/payment-methods");
    }
}
export default new AuthService();