<template>
    <div class="container py-5">
        <h1 class="text-center fw-bold mb-5">Tài Khoản Của Tôi</h1>

        <div class="card shadow-sm border-0">
            <div class="row g-0">
                <!-- SIDEBAR -->

                <div class="col-lg-3 border-end">
                    <ProfileSidebar :user="user" :current-tab="currentTab" @reload-user="loadProfile"
                        @change-tab="changeTab" @logout="logout" />
                </div>

                <!-- CONTENT -->

                <div class="col-lg-9">
                    <!-- PROFILE -->

                    <PersonalInfo v-if="currentTab === 'profile'" :user="user" @reload-user="loadProfile" />

                    <!-- ADDRESS -->

                    <ShippingAddress v-if="currentTab === 'address'" />

                    <!-- ORDERS -->

                    <OrderList v-if="currentTab === 'orders'" :orders="orders" :loading="loadingOrders"
                        @view-order="viewOrder" />

                    <!-- ORDER DETAIL -->

                    <OrderDetail v-if="currentTab === 'order-detail' && selectedOrderId" :order-id="selectedOrderId"
                        @back="changeTab('orders')" @cancelled="handleOrderCancelled" />
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import ProfileSidebar from "@/components/profile/ProfileSidebar.vue";
import PersonalInfo from "@/components/profile/PersonalInfo.vue";
import OrderTable from "@/components/profile/OrderTable.vue";
import ShippingAddress from "@/components/profile/ShippingAddress.vue";
import OrderList from "@/components/profile/OrderList.vue";
import OrderDetail from "@/components/profile/OrderDetail.vue";
import UserService from "@/services/auth.service";
import OrderService from "@/services/order.service";
import Swal from "sweetalert2";

export default {
    components: {
        ProfileSidebar,

        PersonalInfo,

        ShippingAddress,

        OrderList,

        OrderDetail,
    },

    data() {
        return {
            currentTab: "profile",

            user: {
                id: "",

                fullName: "",

                username: "",

                email: "",

                phoneNumber: "",

                address: "",

                birthday: "",

                avatar: "",
            },

            orders: [],

            loadingOrders: false,

            selectedOrderId: null,
        };
    },

    methods: {
        // PROFILE

        async loadProfile() {
            try {
                const res = await UserService.userInfo();

                if (res.errCode === 0) {
                    this.user = res.data;
                } else {
                    alert(res.message);
                }
            } catch (error) {
                console.error("LOAD PROFILE:", error);
            }
        },

        // ORDERS

        async loadOrders() {
            this.loadingOrders = true;

            try {
                const res = await OrderService.getOrders();
                console.log("ORDERS:", res.data);

                if (res.data.errCode === 0) {
                    this.orders = res.data.data || [];
                } else {
                    Swal.fire({
                        icon: "error",

                        title: "Không thể tải đơn hàng",

                        text: res.data.message,

                        confirmButtonColor: "#212529",
                    });
                }
            } catch (error) {
                console.error("GET ORDERS ERROR:", error);

                Swal.fire({
                    icon: "error",

                    title: "Lỗi tải đơn hàng",

                    text: "Không thể tải danh sách đơn hàng.",

                    confirmButtonColor: "#212529",
                });
            } finally {
                this.loadingOrders = false;
            }
        },

        // CHANGE TAB

        async changeTab(tab) {
            this.currentTab = tab;

            if (tab === "orders") {
                await this.loadOrders();
            }
        },

        // VIEW ORDER

        viewOrder(order) {
            console.log("VIEW ORDER:", order);

            this.selectedOrderId = order.id;

            this.currentTab = "order-detail";
        },

        // ORDER CANCELLED

        async handleOrderCancelled() {
            this.selectedOrderId = null;

            this.currentTab = "orders";

            await this.loadOrders();
        },

        // LOGOUT

        async logout() {
            const result = await Swal.fire({
                icon: "question",

                title: "Đăng xuất?",

                text: "Bạn có chắc muốn đăng xuất?",

                showCancelButton: true,

                confirmButtonText: "Đăng xuất",

                cancelButtonText: "Hủy",

                confirmButtonColor: "#212529",
            });

            if (!result.isConfirmed) {
                return;
            }

            try {
                /*
                 * Nếu auth.service của bạn
                 * đã có logout thì gọi ở đây.
                 *
                 * await UserService.logout();
                 */

                localStorage.removeItem("token");

                localStorage.removeItem("user");

                this.$router.push("/login");
            } catch (error) {
                console.error(error);
            }
        },
    },

    mounted() {
        this.loadProfile();
    },
};
</script>
v
