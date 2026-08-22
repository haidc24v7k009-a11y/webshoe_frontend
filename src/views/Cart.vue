<template>
    <div class="container py-5">
        <div class="text-center mb-5">
            <h1 class="fw-bold">Giỏ hàng</h1>

            <p class="text-secondary">{{ cart.length }} Sản phẩm</p>
        </div>

        <EmptyCart v-if="cart.length === 0" />

        <div class="row" v-else>
            <div class="col-lg-8">
                <CartItem v-for="item in cart" :key="item.id" :item="item" @reload="loadCart" />
            </div>

            <div class="col-lg-4">
                <CartSummary :cart="cart" />
            </div>
        </div>
    </div>
</template>

<script>
import CartItem from "@/components/cart/CartItem.vue";
import CartSummary from "@/components/cart/CartSummary.vue";
import EmptyCart from "@/components/cart/EmptyCart.vue";
import UserService from "@/services/auth.service";

export default {
    components: {
        CartItem,

        CartSummary,

        EmptyCart,
    },

    data() {
        return {
            cart: [],

            loading: false,
        };
    },

    methods: {
        async loadCart() {
            this.loading = true;

            try {
                const res = await UserService.getCart();

                if (res.data.errCode === 0) {
                    this.cart = res.data.data;
                }
            } catch (e) {
                console.log(e);
            } finally {
                this.loading = false;
            }
        },
    },

    mounted() {
        this.loadCart();
    },
};
</script>
