<template>
    <div class="summary">
        <h4 class="fw-bold mb-4">Tổng đơn hàng</h4>

        <div class="d-flex justify-content-between mb-3">
            <span> Tạm tính </span>

            <strong> ${{ subtotal }} </strong>
        </div>

        <div class="d-flex justify-content-between mb-3">
            <span> Phí Ship </span>

            <strong class="text-success"> Free </strong>
        </div>

        <div class="d-flex justify-content-between mb-3">
            <span> Giảm giá </span>

            <strong> $0 </strong>
        </div>

        <hr />
        <div class="d-flex justify-content-between mb-3">
            <span> Số lượng </span>

            <strong>
                {{ totalItems }}
            </strong>
        </div>
        <div class="d-flex justify-content-between mb-4">
            <h5 class="mb-0">Tổng tiền</h5>

            <h4 class="fw-bold mb-0">${{ total }}</h4>
        </div>

        <button class="btn btn-dark checkout" @click="goToCheckout" :disabled="cart.length === 0">
            <i class="fa-solid fa-credit-card me-2"></i>

            Thanh toán
        </button>

        <RouterLink to="/products" class="btn btn-outline-dark w-100 mt-3">
            Tiếp tục mua sắm
        </RouterLink>
    </div>
</template>

<script>
export default {
    props: {
        cart: {
            type: Array,

            default: () => [],
        },
    },

    computed: {
        subtotal() {
            let total = 0;

            this.cart.forEach((item) => {
                total += item.quantity * item.ProductVariant.Product.price;
            });

            return total.toLocaleString();
        },

        total() {
            let total = 0;

            this.cart.forEach((item) => {
                total += item.quantity * item.ProductVariant.Product.price;
            });

            return total.toLocaleString();
        },

        totalItems() {
            return this.cart.reduce(
                (sum, item) => sum + item.quantity,

                0,
            );
        },
    },

    methods: {
        checkout() {
            this.$router.push("/checkout");
        },

        goToCheckout() {



            this.$router.push("/checkout");

        }
    },
};
</script>

<style scoped>
.summary {
    background: white;

    border-radius: 18px;

    padding: 28px;

    border: 1px solid #ececec;

    position: sticky;

    top: 30px;
}

.checkout {
    width: 100%;

    height: 50px;

    border-radius: 12px;

    font-weight: 600;
}
</style>
