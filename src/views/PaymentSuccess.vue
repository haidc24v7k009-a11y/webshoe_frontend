<template>
    <div class="payment-success-page">
        <div class="success-card">

            <!-- Success Icon -->
            <div class="success-icon">
                <i class="bi bi-patch-check-fill"></i>
            </div>

            <h2 class="mt-4 fw-bold">
                Thanh toán thành công!
            </h2>

            <p class="text-muted mb-4">
                Cảm ơn bạn đã mua hàng. Đơn hàng của bạn đã được đặt thành công.
            </p>

            <!-- Order Info -->
            <div class="order-info" v-if="order">
                <div class="info-row">
                    <span>Order ID</span>
                    <strong>#{{ order.id }}</strong>
                </div>

                <div class="info-row">
                    <span>Total</span>
                    <strong>
                        {{ formatPrice(order.total_amount) }}
                    </strong>
                </div>

                <div class="info-row">
                    <span>Payment</span>
                    <strong>{{ order.payment_method_name || "Online Payment" }}</strong>
                </div>
            </div>

            <!-- Actions -->
            <div class="actions mt-4">

                <button class="btn btn-dark w-100 mb-2" @click="viewOrder">
                    Xem Đơn Hàng
                </button>

                <button class="btn btn-outline-dark w-100" @click="continueShopping">
                    Tiếp Tục Mua Sắm
                </button>

            </div>

        </div>
    </div>
</template>

<script>
export default {
    name: "PaymentSuccess",

    data() {
        return {
            order: null
        };
    },

    async mounted() {
        await this.loadOrder();
    },

    methods: {

        formatPrice(price) {
            if (!price) return "0 ₫";

            return Number(price).toLocaleString("vi-VN") + " ₫";
        },

        viewOrder() {
            if (this.order?.id) {
                this.$router.push(`/order/${this.order.id}`);
            }
        },

        continueShopping() {
            this.$router.push("/");
        },
        async loadOrder() {
            try {

                const orderId = this.$route.params.id;

                console.log("ORDER ID:", orderId);

                const res =
                    await OrderService.getOrderDetail(orderId);

                console.log("ORDER:", res.data);

                if (res.data.errCode === 0) {

                    this.order = res.data.data;

                } else {

                    Swal.fire({
                        icon: "error",
                        title: "Order not found",
                        text: res.data.message
                    });

                }

            } catch (error) {

                console.error(
                    "GET ORDER DETAIL ERROR:",
                    error
                );

                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "Unable to load order information."
                });

            } finally {

                this.loading = false;
            }
        }
    }
};
</script>

<style scoped>
.payment-success-page {
    min-height: 80vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #f8f9fa;
    padding: 40px 15px;
}

.success-card {
    width: 100%;
    max-width: 500px;
    background: white;
    padding: 45px 40px;
    border-radius: 12px;
    text-align: center;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}

.success-icon {
    width: 80px;
    height: 80px;
    margin: 0 auto;
    border-radius: 50%;
    background: #198754;
    color: white;

    display: flex;
    justify-content: center;
    align-items: center;

    font-size: 38px;
}

.order-info {
    background: #f8f9fa;
    border-radius: 8px;
    padding: 15px 20px;
    text-align: left;
}

.info-row {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid #dee2e6;
}

.info-row:last-child {
    border-bottom: none;
}

.info-row span {
    color: #6c757d;
}

.info-row strong {
    color: #212529;
}

.actions button {
    height: 45px;
}
</style>