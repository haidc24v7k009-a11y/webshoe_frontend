<template>
    <div class="order-detail-page">
        <!-- Back -->

        <button class="btn btn-outline-dark" @click="$emit('back')">
            <i class="bi bi-clipboard-check-fill"></i>

            Đơn hàng của tôi
        </button>

        <!-- Loading -->

        <div v-if="loading" class="loading-container">
            <div class="spinner-border" role="status"></div>

            <p class="text-muted mt-3">Đang tải chi tiết đơn hàng...</p>
        </div>

        <template v-else-if="order">
            <!-- Header -->

            <div class="detail-header mt-4">
                <div>
                    <h4 class="fw-bold mb-1">Chi tiết đơn hàng</h4>

                    <span class="text-muted"> #{{ order.id }} </span>
                </div>

                <div class="text-end">
                    <span class="status" :class="getStatusClass(order.order_status)">
                        {{ getStatusText(order.order_status) }}
                    </span>

                    <p class="text-muted small mt-2 mb-0">
                        {{ formatDateTime(order.ordered_at) }}
                    </p>
                </div>
            </div>

            <!-- Timeline -->

            <div v-if="order.order_status !== 'cancelled'" class="detail-card mt-4">
                <h6 class="fw-bold mb-4">Trạng thái đơn hàng</h6>

                <div class="timeline">
                    <div v-for="(step, index) in steps" :key="step.value" class="timeline-step" :class="{
                        active: index <= currentStep,
                    }">
                        <div class="timeline-circle">

                            <i v-if="index < currentStep" class="fa-solid fa-check"></i>
                            <span v-else>
                                {{ index + 1 }}
                            </span>
                        </div>

                        <span>
                            <i :class="step.icon"></i>
                            {{ step.label }}
                        </span>
                    </div>
                </div>
            </div>

            <!-- Cancelled -->

            <div v-else class="cancelled-box mt-4">
                <i class="fa-solid fa-circle-xmark"></i>

                <div>
                    <strong> Đơn hàng đã bị hủy </strong>

                    <p class="mb-0 small">Đơn hàng này không còn được xử lý.</p>
                </div>
            </div>

            <div class="row mt-4">
                <!-- LEFT -->

                <div class="col-lg-7">
                    <!-- Products -->

                    <div class="detail-card">
                        <h6 class="fw-bold mb-3"> <i class="bi bi-basket-fill"></i> Sản phẩm</h6>

                        <div v-for="item in order.OrderItems" :key="item.id" class="detail-product">
                            <img :src="getProductImage(item)" class="detail-image" alt="Product" />

                            <div class="detail-product-info">
                                <h6 class="fw-bold mb-1">
                                    {{ getProductName(item) }}
                                </h6>

                                <p class="text-muted small mb-1">
                                    Size:
                                    {{ getSize(item) }}

                                    &nbsp; | &nbsp; Color:
                                    {{ getColor(item) }}
                                </p>

                                <span class="text-muted small">
                                    Số lượng:
                                    {{ item.quantity }}
                                </span>
                            </div>

                            <strong>
                                {{ formatPrice(item.subtotal) }}
                            </strong>
                        </div>
                    </div>

                    <!-- Shipping address -->

                    <div class="detail-card mt-3">
                        <h6 class="fw-bold mb-3"><i class="bi bi-signpost-fill"></i> Địa chỉ giao hàng</h6>

                        <template v-if="order.ShippingAddress">
                            <strong>
                                {{ getAddressName() }}
                            </strong>

                            <p class="text-muted small mb-1">
                                {{ getAddressPhone() }}
                            </p>

                            <p class="text-muted small mb-0">
                                {{ getAddressText() }}
                            </p>
                        </template>

                        <p v-else class="text-muted mb-0">Không có thông tin địa chỉ</p>
                    </div>

                    <!-- Payment -->

                    <div class="detail-card mt-3">
                        <h6 class="fw-bold mb-3"><i class="bi bi-credit-card-2-back-fill"></i> Phương thức thanh toán
                        </h6>

                        <div class="payment-method">
                            <i class="fa-solid fa-credit-card"></i>

                            <span>
                                {{ getPaymentMethod() }}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- RIGHT -->

                <div class="col-lg-5">
                    <!-- Summary -->

                    <div class="detail-card">
                        <h6 class="fw-bold mb-4">Tóm tắt đơn hàng</h6>

                        <div class="summary-row">
                            <span> Tạm tính </span>

                            <span>
                                {{ formatPrice(order.initinal_price) }}
                            </span>
                        </div>

                        <div class="summary-row">
                            <span> Phí vận chuyển </span>

                            <span>
                                {{ formatPrice(order.shipping_fee) }}
                            </span>
                        </div>

                        <div class="summary-row">
                            <span> Giảm giá </span>

                            <span class="discount">
                                -
                                {{ formatPrice(order.discount_amount) }}
                            </span>
                        </div>

                        <hr />

                        <div class="summary-total">
                            <span> Tổng cộng </span>

                            <strong>
                                {{ formatPrice(order.total_amount) }}
                            </strong>
                        </div>
                    </div>

                    <!-- Note -->

                    <div v-if="order.note" class="detail-card mt-3">
                        <h6 class="fw-bold mb-2">Ghi chú</h6>

                        <p class="text-muted small mb-0">
                            {{ order.note }}
                        </p>
                    </div>

                    <!-- Cancel -->

                    <button v-if="order.order_status === 'pending'" class="btn btn-outline-danger w-100 mt-3"
                        @click="cancelOrder">
                        <i class="bi bi-x-octagon"></i>

                        Hủy đơn hàng
                    </button>
                </div>
            </div>
        </template>
    </div>
</template>

<script>
import OrderService from "@/services/order.service";

import Swal from "sweetalert2";

export default {
    name: "OrderDetail",

    props: {
        orderId: {
            type: [Number, String],

            required: true,
        },
    },

    data() {
        return {
            order: null,

            loading: false,

            steps: [
                {
                    icon: "bi bi-bag-fill",
                    label: "Đặt hàng",
                    value: "pending",
                },

                {
                    icon: "bi bi-check-circle-fill",
                    label: "Xác nhận",
                    value: "confirmed",
                },

                {
                    icon: "bi bi-truck",
                    label: "Đang giao",
                    value: "shipping",
                },

                {
                    icon: "bi bi-box-seam",
                    label: "Đã giao",
                    value: "completed",
                },
            ],
        };
    },

    computed: {
        currentStep() {
            const map = {
                pending: 0,

                confirmed: 1,

                shipping: 2,

                completed: 3,
            };

            return map[this.order?.order_status] ?? 0;
        },
    },

    async mounted() {
        await this.loadOrder();
    },

    methods: {
        async loadOrder() {
            this.loading = true;

            try {
                const res = await OrderService.getOrderDetail(this.orderId);

                console.log("ORDER DETAIL:", res.data);

                if (res.data.errCode === 0) {
                    this.order = res.data.data;
                } else {
                    Swal.fire({
                        icon: "error",

                        title: "Không thể tải đơn hàng",

                        text: res.data.message,

                        confirmButtonColor: "#212529",
                    });
                }
            } catch (error) {
                console.error("GET ORDER DETAIL ERROR:", error);

                Swal.fire({
                    icon: "error",

                    title: "Lỗi",

                    text: "Không thể tải chi tiết đơn hàng.",

                    confirmButtonColor: "#212529",
                });
            } finally {
                this.loading = false;
            }
        },

        formatPrice(price) {
            return Number(price || 0).toLocaleString("vi-VN") + " ₫";
        },

        formatDateTime(date) {
            if (!date) {
                return "-";
            }

            return new Date(date).toLocaleString("vi-VN");
        },

        getStatusText(status) {
            const map = {
                pending: "Chờ xác nhận",

                confirmed: "Đã xác nhận",

                shipping: "Đang giao",

                completed: "Đã giao",

                cancelled: "Đã hủy",
            };

            return map[status] || status;
        },

        getStatusClass(status) {
            return {
                "status-pending": status === "pending",

                "status-confirmed": status === "confirmed",

                "status-shipping": status === "shipping",

                "status-completed": status === "completed",

                "status-cancelled": status === "cancelled",
            };
        },

        getProductName(item) {
            return item?.ProductVariant?.Product?.productName || "Sản phẩm";
        },

        getProductImage(item) {
            console.log(
                "ProductVariant:",
                item?.ProductVariant
            );

            console.log(
                "Product:",
                item?.ProductVariant?.Product
            );

            console.log(
                "ProductImages:",
                item?.ProductVariant?.Product?.ProductImages
            );
            console.log("getProductImage", item?.ProductVariant?.Product?.ProductImages?.[0]?.image_path);

            return (
                item?.ProductVariant?.Product?.ProductImages?.[0]?.image_path ||
                "/image/products/default.jpg"
            );
        },

        getSize(item) {
            return item?.ProductVariant?.Size?.sizeNumber || "-";
        },

        getColor(item) {
            return item?.ProductVariant?.Color?.colorName || "-";
        },

        getAddressName() {
            const address = this.order.ShippingAddress;

            return address.name_receiver || address.name_receiver || "-";
        },

        getAddressPhone() {
            const address = this.order.ShippingAddress;

            return (
                address.phone_number || address.phone_number || address.phoneNumber || "-"
            );
        },

        getAddressText() {
            const address = this.order?.ShippingAddress;

            if (!address) {
                return "-";
            }

            return [
                address.address_detail,
                address.ward,
                address.district,
                address.province
            ]
                .filter(Boolean)
                .join(", ");
        },

        getPaymentMethod() {
            const payment = this.order.PaymentMethod;

            return (
                payment?.name ||
                payment?.payment_name ||
                payment?.method_name ||
                "Không xác định"
            );
        },

        async cancelOrder() {
            const result = await Swal.fire({
                icon: "warning",

                title: "Hủy đơn hàng?",

                text: "Bạn có chắc muốn hủy đơn hàng này?",

                showCancelButton: true,

                confirmButtonText: "Hủy đơn hàng",

                cancelButtonText: "Không",

                confirmButtonColor: "#dc3545",

                cancelButtonColor: "#6c757d",
            });

            if (!result.isConfirmed) {
                return;
            }

            try {
                const res = await OrderService.cancelOrder(this.order.id);

                if (res.data.errCode === 0) {
                    await Swal.fire({
                        icon: "success",

                        title: "Đã hủy đơn hàng",

                        text: "Đơn hàng đã được hủy thành công.",

                        confirmButtonColor: "#212529",
                    });

                    this.$emit("cancelled");
                } else {
                    Swal.fire({
                        icon: "error",

                        title: "Không thể hủy đơn hàng",

                        text: res.data.message,

                        confirmButtonColor: "#212529",
                    });
                }
            } catch (error) {
                console.error(error);

                Swal.fire({
                    icon: "error",

                    title: "Hủy đơn hàng thất bại",

                    text: "Đã xảy ra lỗi.",

                    confirmButtonColor: "#212529",
                });
            }
        },
    },
};
</script>

<style scoped>
.order-detail-page {
    padding: 32px;
}

.back-btn {
    border: 0;

    background: transparent;

    padding: 0;

    font-size: 14px;

    font-weight: 500;
}

.back-btn:hover {
    opacity: 0.6;
}

.detail-header {
    display: flex;

    justify-content: space-between;

    align-items: center;
}

.status {
    display: inline-block;

    padding: 6px 12px;

    border-radius: 20px;

    font-size: 11px;

    font-weight: 600;
}

.status-pending {
    background: #fff3cd;

    color: #856404;
}

.status-confirmed {
    background: #e2e3e5;

    color: #41464b;
}

.status-shipping {
    background: #cff4fc;

    color: #055160;
}

.status-completed {
    background: #d1e7dd;

    color: #0f5132;
}

.status-cancelled {
    background: #f8d7da;

    color: #842029;
}

.detail-card {
    background: white;

    border: 1px solid #e5e5e5;

    border-radius: 10px;

    padding: 22px;
}

.timeline {
    display: flex;

    justify-content: space-between;

    position: relative;
}

.timeline::before {
    content: "";

    position: absolute;

    top: 15px;

    left: 10%;

    right: 10%;

    height: 2px;

    background: #ddd;
}

.timeline-step {
    position: relative;

    z-index: 1;

    display: flex;

    flex-direction: column;

    align-items: center;

    gap: 8px;

    color: #aaa;

    font-size: 11px;

    text-align: center;
}

.timeline-circle {
    width: 30px;

    height: 30px;

    border-radius: 50%;

    background: #eee;

    display: flex;

    justify-content: center;

    align-items: center;
}

.timeline-step.active {
    color: #111;

    font-weight: 600;
}

.timeline-step.active .timeline-circle {
    background: #111;

    color: white;
}

.cancelled-box {
    display: flex;

    align-items: center;

    gap: 15px;

    padding: 18px 20px;

    border-radius: 10px;

    background: #f8d7da;

    color: #842029;
}

.cancelled-box i {
    font-size: 25px;
}

.detail-product {
    display: flex;

    align-items: center;

    gap: 15px;

    padding: 15px 0;

    border-bottom: 1px solid #eee;
}

.detail-product:last-child {
    border-bottom: 0;
}

.detail-image {
    width: 75px;

    height: 75px;

    object-fit: cover;

    border-radius: 8px;

    background: #f5f5f5;
}

.detail-product-info {
    flex: 1;
}

.payment-method {
    display: flex;

    align-items: center;

    gap: 12px;
}

.payment-method i {
    font-size: 20px;
}

.summary-row {
    display: flex;

    justify-content: space-between;

    margin-bottom: 14px;

    color: #666;

    font-size: 14px;
}

.discount {
    color: #198754;
}

.summary-total {
    display: flex;

    justify-content: space-between;

    font-size: 17px;
}

.loading-container {
    text-align: center;

    padding: 70px 20px;
}

@media (max-width: 768px) {
    .order-detail-page {
        padding: 20px 15px;
    }

    .detail-header {
        align-items: flex-start;

        gap: 15px;
    }

    .timeline-step span {
        font-size: 10px;
    }

    .detail-product strong {
        display: none;
    }
}
</style>
