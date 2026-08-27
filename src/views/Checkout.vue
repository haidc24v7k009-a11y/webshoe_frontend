<template>
    <div class="container py-5">

        <h2 class="fw-bold mb-4">
            Checkout
        </h2>

        <div v-if="loading" class="text-center py-5">
            <div class="spinner-border"></div>
        </div>

        <div v-else class="row g-4">

            <!-- LEFT -->
            <div class="col-lg-7">

                <!-- SHIPPING ADDRESS -->
                <div class="checkout-card mb-4">

                    <div class="d-flex justify-content-between align-items-center mb-3">

                        <h5 class="fw-bold mb-0">
                            Shipping Address
                        </h5>

                        <router-link to="/user/profile" class="btn btn-sm btn-outline-dark">
                            Manage Address
                        </router-link>

                    </div>

                    <div v-if="addresses.length === 0" class="alert alert-warning">
                        You don't have any shipping address.
                    </div>

                    <div v-for="address in addresses" :key="address.id" class="address-item mb-2" :class="{
                        selected: selectedAddressId === address.id
                    }" @click="selectedAddressId = address.id">

                        <div class="d-flex align-items-start">

                            <input class="form-check-input me-3 mt-1" type="radio" :value="address.id"
                                v-model="selectedAddressId">

                            <div>

                                <div class="fw-bold">

                                    {{ address.name_receiver }}

                                    <span v-if="address.default_address" class="badge bg-dark ms-2">
                                        Default
                                    </span>

                                </div>

                                <div class="text-secondary small mt-1">

                                    {{ address.phone_number }}

                                </div>

                                <div class="text-secondary small">

                                    {{ address.address_detail }},
                                    {{ address.ward }},
                                    {{ address.district }},
                                    {{ address.province }}

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                <!-- PAYMENT -->
                <div class="checkout-card mb-4">

                    <h5 class="fw-bold mb-3">
                        Payment Method
                    </h5>

                    <!-- <div v-for="method in paymentMethods" :key="method.id" class="payment-item" :class="{
                        selected: selectedPaymentId === method.id
                    }" @click="selectedPaymentId = method.id">

                        <input class="form-check-input me-3" type="radio" :value="method.id"
                            v-model="selectedPaymentId">

                        <div>
                            <div class="payment-icon">

                                <i class="bi bi-cash-coin"></i>

                            </div>
                            <div class="fw-semibold">
                                {{ method.method_name }}
                            </div>

                            <div class="text-secondary small">
                                {{ method.description }}
                            </div>

                        </div>

                    </div> -->

                    <div v-for="method in paymentMethods" :key="method.id" class="payment-item" :class="{
                        selected: selectedPaymentId === method.id
                    }" @click="selectedPaymentId = method.id">

                        <input class="form-check-input me-3" type="radio" :value="method.id"
                            v-model="selectedPaymentId">

                        <div class="payment-icon">

                            <i class="bi bi-cash-coin"></i>

                        </div>

                        <div>

                            <div class="payment-name">
                                {{ method.method_name }}
                            </div>

                            <div class="payment-description">
                                {{ method.description }}
                            </div>

                        </div>

                    </div>
                </div>



                <!-- NOTE -->
                <div class="checkout-card">

                    <h5 class="fw-bold mb-3">
                        Order Note
                    </h5>

                    <textarea v-model="note" class="form-control" rows="4" placeholder="Note for seller..."></textarea>

                </div>

            </div>


            <!-- RIGHT -->
            <div class="col-lg-5">

                <div class="checkout-card">

                    <h5 class="fw-bold mb-4">
                        Your Order
                    </h5>

                    <!-- PRODUCTS -->
                    <div v-for="item in cartItems" :key="item.id" class="cart-item">

                        <img :src="getProductImage(item)" class="product-image">

                        <div class="flex-grow-1 ms-3">

                            <div class="fw-semibold">
                                {{ getProductName(item) }}
                            </div>

                            <div class="text-secondary small">

                                {{ getColor(item) }}

                                ·

                                {{ getSize(item) }}

                            </div>

                            <div class="small">
                                Quantity: {{ item.quantity }}
                            </div>

                        </div>

                        <div class="fw-semibold">

                            {{ formatPrice(
                                getItemPrice(item) * item.quantity
                            ) }}

                        </div>

                    </div>


                    <hr>


                    <!-- SUMMARY -->
                    <div class="d-flex justify-content-between mb-2">

                        <span>
                            Subtotal
                        </span>

                        <span>
                            {{ formatPrice(subtotal) }}
                        </span>

                    </div>


                    <div class="d-flex justify-content-between mb-2">

                        <span>
                            Shipping
                        </span>

                        <span>
                            {{ formatPrice(shippingFee) }}
                        </span>

                    </div>


                    <div class="d-flex justify-content-between mb-2">

                        <span>
                            Discount
                        </span>

                        <span class="text-danger">
                            -{{ formatPrice(discountAmount) }}
                        </span>

                    </div>


                    <hr>


                    <div class="d-flex justify-content-between">

                        <span class="fw-bold fs-5">
                            Total
                        </span>

                        <span class="fw-bold fs-5 text-danger">
                            {{ formatPrice(totalAmount) }}
                        </span>

                    </div>


                    <button class="btn btn-dark w-100 mt-4 py-3" :disabled="submitting" @click="placeOrder">

                        <span v-if="submitting" class="spinner-border spinner-border-sm me-2"></span>

                        {{ submitting ? "Processing..." : "Place Order" }}

                    </button>

                </div>

            </div>

        </div>

    </div>
</template>


<script>

import Swal from "sweetalert2";
import UserService from "@/services/auth.service";
import OrderService from "@/services/shore.service";

export default {

    data() {

        return {

            loading: false,

            submitting: false,

            cartItems: [],

            addresses: [],

            paymentMethods: [],

            selectedAddressId: null,

            selectedPaymentId: null,

            shippingFee: 30000,

            discountAmount: 0,

            note: ""

        };

    },

    computed: {

        subtotal() {

            return this.cartItems.reduce((total, item) => {

                const price = Number(this.getItemPrice(item));

                return total + price * Number(item.quantity);

            }, 0);

        },

        totalAmount() {

            return (
                this.subtotal +
                Number(this.shippingFee) -
                Number(this.discountAmount)
            );

        }

    },

    methods: {

        async loadCheckout() {

            this.loading = true;

            try {

                // API cart của bạn
                const cartRes = await UserService.getCart();

                this.cartItems = cartRes.data.data || [];

                // API shipping address
                const addressRes =
                    await UserService.getShippingAddresses();

                this.addresses =
                    addressRes.data.data || [];

                // Chọn địa chỉ mặc định
                const defaultAddress =
                    this.addresses.find(
                        address => address.default_address
                    );

                if (defaultAddress) {

                    this.selectedAddressId =
                        defaultAddress.id;

                }

                // API payment method
                const paymentRes =
                    await UserService.getPaymentMethods();

                this.paymentMethods =
                    paymentRes.data.data || [];

                // Nếu có payment method
                if (this.paymentMethods.length > 0) {

                    this.selectedPaymentId =
                        this.paymentMethods[0].id;

                }

            } catch (error) {

                console.error(error);

                Swal.fire({
                    icon: "error",
                    title: "Cannot load checkout",
                    text: "Please try again."
                });

            } finally {

                this.loading = false;

            }

        },


        async placeOrder() {

            if (!this.selectedAddressId) {

                Swal.fire({
                    icon: "warning",
                    title: "Shipping address required",
                    text: "Please select a shipping address."
                });

                return;

            }

            if (!this.selectedPaymentId) {

                Swal.fire({
                    icon: "warning",
                    title: "Payment method required",
                    text: "Please select a payment method."
                });

                return;

            }

            if (!this.cartItems.length) {

                Swal.fire({
                    icon: "warning",
                    title: "Your cart is empty"
                });

                return;

            }

            const confirm = await Swal.fire({

                icon: "question",

                title: "Place order?",

                text: "Do you want to place this order?",

                showCancelButton: true,

                confirmButtonText: "Place Order",

                cancelButtonText: "Cancel",

                confirmButtonColor: "#212529"

            });

            if (!confirm.isConfirmed) {
                return;
            }

            this.submitting = true;

            try {

                const orderData = {

                    shipping_address_id:
                        this.selectedAddressId,

                    payment_method_id:
                        this.selectedPaymentId,

                    shipping_fee:
                        this.shippingFee,

                    discount_amount:
                        this.discountAmount,

                    note:
                        this.note,

                    items:
                        this.cartItems.map(item => ({

                            product_variant_id:
                                item.product_variant_id,

                            quantity:
                                item.quantity

                        }))

                };


                console.log("ORDER DATA:", orderData);


                const res =
                    await OrderService.createOrder(orderData);


                if (res.data.errCode === 0) {

                    await Swal.fire({

                        icon: "success",

                        title: "Order placed successfully",

                        text: "Thank you for your purchase.",

                        confirmButtonColor: "#212529"

                    });

                    this.$router.push(
                        `/payment-success/${res.data.data.id}`
                    );

                } else {

                    Swal.fire({

                        icon: "error",

                        title: "Order failed",

                        text: res.data.message,

                        confirmButtonColor: "#212529"

                    });

                }

            } catch (error) {

                console.error(error);

                Swal.fire({

                    icon: "error",

                    title: "Order failed",

                    text: "Something went wrong.",

                    confirmButtonColor: "#212529"

                });

            } finally {

                this.submitting = false;

            }

        },


        getProductName(item) {

            return item.ProductVariant?.Product?.productName
                || item.product_variant?.Product?.productName
                || "Product";

        },


        getProductImage(item) {

            return (
                item.ProductVariant?.Product?.ProductImages?.[0]?.image_path
                ||
                item.product_variant?.Product?.ProductImages?.[0]?.image_path
                ||
                "/image/no-image.jpg"
            );

        },


        getColor(item) {

            return (
                item.ProductVariant?.Color?.colorName
                ||
                item.product_variant?.Color?.colorName
                ||
                ""

            );

        },


        getSize(item) {

            return (
                item.ProductVariant?.Size?.sizeName ||
                item.product_variant?.Size?.sizeName
                ||
                ""

            );

        },


        getItemPrice(item) {

            return Number(
                item.ProductVariant?.Product?.price
                ||
                item.product_variant?.Product?.price
                ||
                item.price
                ||
                0
            );

        },


        formatPrice(price) {

            return Number(price).toLocaleString("vi-VN") + " đ";

        },

        // async calculateShippingFee() {

        //     if (!this.selectedAddressId) {

        //         this.shippingFee = 0;

        //         return;
        //     }

        //     try {

        //         const res =
        //             await UserService.calculateShippingFee(
        //                 this.selectedAddressId
        //             );

        //         if (res.data.errCode === 0) {

        //             this.shippingFee =
        //                 Number(
        //                     res.data.data.shipping_fee
        //                 );

        //         } else {

        //             this.shippingFee = 0;

        //             Swal.fire({
        //                 icon: "error",
        //                 title: "Cannot calculate shipping fee",
        //                 text: res.data.message
        //             });

        //         }

        //     } catch (error) {

        //         console.error(
        //             "Calculate shipping fee:",
        //             error
        //         );

        //         this.shippingFee = 0;

        //         Swal.fire({
        //             icon: "error",
        //             title: "Shipping fee error",
        //             text: "Cannot calculate shipping fee."
        //         });

        //     }

        // }

    },
    // watch: {

    //     selectedAddressId(newAddressId) {

    //         if (newAddressId) {

    //             this.calculateShippingFee();

    //         }

    //     }

    // },



    mounted() {

        this.loadCheckout();

    }

};

</script>


<style scoped>
.checkout-card {

    background: white;

    border: 1px solid #eee;

    border-radius: 16px;

    padding: 24px;

}

.address-item {

    padding: 16px;

    border: 1px solid #ddd;

    border-radius: 12px;

    cursor: pointer;

    transition: .2s;

}

.address-item:hover {

    border-color: #111;

}

.address-item.selected {

    border: 2px solid #111;

    background: #fafafa;

}

/* Payment */

.payment-item {
    display: flex;
    align-items: center;
    border: 1px solid #ddd;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 10px;
    cursor: pointer;
    transition: .2s;
}

.payment-item:hover {
    border-color: #111;
}

.payment-item.active {
    border: 2px solid #111;
    background: #fafafa;
}

.payment-icon {
    width: 42px;
    height: 42px;
    border-radius: 10px;
    background: #f1f1f1;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 14px;
}

.payment-name {
    font-weight: 600;
}

.payment-description {
    font-size: 13px;
    color: #777;
    margin-top: 3px;
}

.cart-item {

    display: flex;

    align-items: center;

    margin-bottom: 18px;

}

.product-image {

    width: 75px;

    height: 75px;

    object-fit: contain;

    border-radius: 10px;

    background: #f7f7f7;

}
</style>