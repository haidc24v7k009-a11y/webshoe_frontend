<template>
    <div class="order-page">
        <!-- Header -->

        <div class="order-header">
            <div>
                <h4 class="fw-bold mb-1">Đơn hàng của tôi</h4>

                <p class="text-muted small mb-0">
                    Theo dõi và quản lý các đơn hàng của bạn
                </p>
            </div>

            <span class="order-count"> {{ filteredOrders.length }} đơn hàng </span>
        </div>

        <!-- Filter -->

        <div class="order-filter mt-4">
            <button v-for="filter in filters" :key="filter.value" class="filter-btn" :class="{
                active: currentFilter === filter.value,
            }" @click="currentFilter = filter.value">
                {{ filter.label }}
            </button>
        </div>

        <!-- Loading -->

        <div v-if="loading" class="loading-container">
            <div class="spinner-border" role="status"></div>

            <p class="text-muted mt-3">Đang tải đơn hàng...</p>
        </div>

        <!-- Orders -->

        <div v-else-if="filteredOrders.length" class="orders mt-4">
            <div v-for="order in filteredOrders" :key="order.id" class="order-card">
                <!-- Top -->

                <div class="order-top">
                    <div>
                        <span class="order-label"> MÃ ĐƠN HÀNG </span>

                        <div class="order-id">#{{ order.id }}</div>
                    </div>

                    <span class="status" :class="getStatusClass(order.order_status)">
                        {{ getStatusText(order.order_status) }}
                    </span>
                </div>

                <!-- Product -->

                <div class="order-product">
                    <img :src="getProductImage(order)" class="product-image" alt="Product" />

                    <div class="product-info">
                        <h6 class="fw-bold mb-1">
                            {{ getProductName(order) }}
                        </h6>

                        <p class="text-muted small mb-1">
                            {{ getProductCount(order) }}
                            sản phẩm
                        </p>

                        <p class="text-muted small mb-0">
                            Đặt ngày
                            {{ formatDate(order.ordered_at) }}
                        </p>
                    </div>

                    <div class="order-price">
                        <span class="text-muted small"> Tổng tiền </span>

                        <strong>
                            {{ formatPrice(order.total_amount) }}
                        </strong>
                    </div>
                </div>

                <!-- Footer -->

                <div class="order-footer">
                    <span class="text-muted small">
                        {{ getDeliveryText(order.order_status) }}
                    </span>

                    <button class="btn-detail" @click="viewOrder(order)">
                        <i class="bi bi-eye-fill"></i> Xem chi tiết


                    </button>
                </div>
            </div>
        </div>

        <!-- Empty -->

        <div v-else class="empty-order">
            <i class="fa-solid fa-box-open"></i>

            <h5 class="fw-bold mt-3">Không tìm thấy đơn hàng</h5>

            <p class="text-muted">Bạn chưa có đơn hàng nào ở trạng thái này.</p>
        </div>
    </div>
</template>

<script>
export default {
    name: "OrderList",

    props: {
        orders: {
            type: Array,

            default: () => [],
        },

        loading: {
            type: Boolean,

            default: false,
        },
    },

    data() {
        return {
            currentFilter: "all",

            filters: [
                {
                    label: "Tất cả",
                    value: "all",
                },

                {
                    label: "Chờ xác nhận",
                    value: "pending",
                },

                {
                    label: "Đã xác nhận",
                    value: "confirmed",
                },

                {
                    label: "Đang giao",
                    value: "shipping",
                },

                {
                    label: "Đã giao",
                    value: "completed",
                },

                {
                    label: "Đã hủy",
                    value: "cancelled",
                },
            ],
        };
    },

    computed: {
        filteredOrders() {
            if (this.currentFilter === "all") {
                return this.orders;
            }

            return this.orders.filter(
                (order) => order.order_status === this.currentFilter,
            );
        },
    },

    methods: {
        viewOrder(order) {
            this.$emit("view-order", order);
        },

        getFirstItem(order) {
            return order.OrderItems?.[0] || null;
        },

        getProductName(order) {
            const item = this.getFirstItem(order);

            return item?.ProductVariant?.Product?.productName || "Sản phẩm";
        },

        getProductCount(order) {
            return order.OrderItems?.length || 0;
        },

        getProductImage(order) {
            // const images = this.order.Product.ProductImages;

            // if (images && images.length > 0) {
            //     return images[0].image_path;
            // }

            // return "/image/no-image.png";
            const item = this.getFirstItem(order);
            console.log("getFirstItem", item);
            const product = item?.ProductVariant?.Product;
            console.log("getProduct", product);
            const image = product?.ProductImages?.[0]?.image_path;
            console.log("getProductImage", image);

            return image || "/image/products/default.jpg";
        },

        formatPrice(price) {
            return Number(price || 0).toLocaleString("vi-VN") + " ₫";
        },

        formatDate(date) {
            if (!date) {
                return "-";
            }

            return new Date(date).toLocaleDateString("vi-VN");
        },

        getStatusText(status) {
            const statusMap = {
                pending: "Chờ xác nhận",

                confirmed: "Đã xác nhận",

                shipping: "Đang giao",

                completed: "Đã giao",

                cancelled: "Đã hủy",
            };

            return statusMap[status] || status;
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

        getDeliveryText(status) {
            const map = {
                pending: "Đơn hàng đang chờ xác nhận",

                confirmed: "Đơn hàng đã được xác nhận",

                shipping: "Đơn hàng đang được giao",

                completed: "Đơn hàng đã giao thành công",

                cancelled: "Đơn hàng đã bị hủy",
            };

            return map[status] || "";
        },
    },
};
</script>

<style scoped>
.order-page {
    padding: 32px;
}

.order-header {
    display: flex;

    justify-content: space-between;

    align-items: center;
}

.order-count {
    background: #f1f1f1;

    padding: 7px 14px;

    border-radius: 20px;

    font-size: 13px;

    color: #555;
}

.order-filter {
    display: flex;

    gap: 8px;

    overflow-x: auto;

    padding-bottom: 5px;
}

.filter-btn {
    background: white;

    border: 1px solid #ddd;

    border-radius: 20px;

    padding: 8px 16px;

    font-size: 13px;

    white-space: nowrap;

    transition: 0.2s;
}

.filter-btn:hover {
    background: #f3f3f3;
}

.filter-btn.active {
    background: #111;

    border-color: #111;

    color: white;
}

.order-card {
    background: white;

    border: 1px solid #e5e5e5;

    border-radius: 10px;

    margin-bottom: 15px;

    overflow: hidden;

    transition: 0.2s;
}

.order-card:hover {
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);
}

.order-top {
    display: flex;

    justify-content: space-between;

    align-items: center;

    padding: 17px 20px;

    border-bottom: 1px solid #eee;
}

.order-label {
    color: #999;

    font-size: 11px;
}

.order-id {
    font-weight: 600;

    margin-top: 3px;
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

.order-product {
    display: flex;

    align-items: center;

    gap: 16px;

    padding: 20px;
}

.product-image {
    width: 75px;

    height: 75px;

    object-fit: cover;

    border-radius: 8px;

    background: #f1f1f1;
}

.product-info {
    flex: 1;
}

.order-price {
    text-align: right;
}

.order-price strong {
    display: block;

    margin-top: 3px;
}

.order-footer {
    display: flex;

    justify-content: space-between;

    align-items: center;

    padding: 14px 20px;

    border-top: 1px solid #eee;
}

.btn-detail {
    border: 0;

    background: transparent;

    font-size: 13px;

    font-weight: 600;

    padding: 5px 0;
}

.btn-detail:hover {
    opacity: 0.55;
}

.loading-container {
    text-align: center;

    padding: 70px 20px;
}

.empty-order {
    text-align: center;

    padding: 70px 20px;

    color: #777;
}

.empty-order i {
    font-size: 45px;
}

@media (max-width: 768px) {
    .order-page {
        padding: 20px 15px;
    }

    .order-header {
        align-items: flex-start;

        gap: 10px;
    }

    .order-product {
        align-items: flex-start;
    }

    .order-price {
        display: none;
    }

    .order-footer {
        align-items: flex-start;

        gap: 15px;
    }
}
</style>
