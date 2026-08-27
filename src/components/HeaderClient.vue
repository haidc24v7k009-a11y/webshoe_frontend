<template>
    <nav class="navbar navbar-expand-lg bg-white border-bottom py-3">
        <div class="container">

            <!-- Logo -->
            <a class="navbar-brand fw-bold fs-3" href="#">
                SSENSE
            </a>

            <!-- Menu -->
            <div class="collapse navbar-collapse justify-content-center">

                <ul class="navbar-nav">

                    <li class="nav-item">
                        <a class="nav-link px-3" href="#">MEN</a>
                    </li>

                    <li class="nav-item">
                        <a class="nav-link px-3" href="#">WOMEN</a>
                    </li>

                    <li class="nav-item">
                        <a class="nav-link px-3" href="#">MARKET</a>
                    </li>

                    <li class="nav-item">
                        <a class="nav-link px-3" href="#">SALE</a>
                    </li>

                </ul>

            </div>

            <!-- Right -->
            <div class="d-flex align-items-center">

                <!-- Search -->
                <button class="btn btn-light rounded-circle me-3 icon-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor"
                        class="bi bi-search" viewBox="0 0 16 16">

                        <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397
                    1.398h-.001q.044.06.098.115l3.85
                    3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1
                    1 0 0 0-.115-.1zM12 6.5a5.5
                    5.5 0 1 1-11 0 5.5
                    5.5 0 0 1 11 0" />

                    </svg>
                </button>

                <!-- Cart -->
                <router-link to="/user/cart">

                    <button class="btn btn-light rounded-circle position-relative me-4 icon-btn">

                        <i class="bi bi-basket2"></i>

                        <span v-if="cartCount > 0"
                            class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                            {{ cartCount }}
                        </span>

                    </button>
                </router-link>

                <!-- Avatar -->
                <router-link to="/user/profile">

                    <img :src="user.avatar || defaultAvatar" class="user-avatar" alt="User Avatar">

                </router-link>

            </div>

        </div>
    </nav>
</template>
<script>
import UserService from "@/services/auth.service";

export default {

    data() {

        return {

            user: {},
            cartCount: 0,
            defaultAvatar: "/image/avatars/default-avatar.jpg"

        };

    },

    methods: {
        async loadCartCount() {
            try {
                const res = await UserService.getCart();

                if (res.data.errCode === 0) {
                    const cartItems = res.data.data || [];

                    this.cartCount = cartItems.reduce(
                        (total, item) => total + Number(item.quantity),
                        0
                    );
                }
            } catch (error) {
                console.log("LOAD CART COUNT ERROR:", error);
                this.cartCount = 0;
            }
        },
        async loadUser() {

            try {

                const res = await UserService.userInfo();

                if (res.errCode === 0) {

                    this.user = res.data;

                }

            } catch (error) {

                console.log(error);

            }

        }

    },

    mounted() {

        this.loadUser();
        this.loadCartCount();
        window.addEventListener(
            "cart-updated",
            this.loadCartCount
        );
    },
    beforeUnmount() {
        window.removeEventListener(
            "cart-updated",
            this.loadCartCount
        );
    },

};
</script>
<style>
/* Header */

.navbar {
    background: #fff;
}

.nav-link {
    font-size: 14px;
    letter-spacing: 1px;
    color: #444;
    font-weight: 500;
}

.nav-link:hover {
    color: #000;
}

/* Icon */

.icon-btn {
    width: 42px;
    height: 42px;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: .3s;
}

.icon-btn:hover {
    background: #111 !important;
    color: white;
}

i.bi:hover {
    color: white;
}

/* Avatar */

.user-avatar {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    object-fit: cover;
    cursor: pointer;
    border: 2px solid #eee;
    transition: .3s;
}

.user-avatar:hover {
    transform: scale(1.08);
}
</style>