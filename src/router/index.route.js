import { createWebHistory, createRouter } from "vue-router";
import { jwtDecode } from "jwt-decode";
import AdminLayout from "@/layouts/AdminLayout.vue";
import ClientLayout from "@/layouts/ClientLayout.vue";

const routes = [
    {
        path: "/403",
        component: () => import("@/views/Forbidden.vue"),
    },
    {
        path: "/login",
        name: "login",
        component: () => import("@/views/LoginForm.vue"),
    }, {
        path: "/register",
        name: "register",
        component: () => import("@/views/Register.vue"),
    },
    {
        path: "/",
        component: ClientLayout,
        children: [

            {
                path: "",
                name: "homepage",
                component: () => import("@/views/homepage.vue"),

            },

            {
                path: "/product/:id",
                name: "product-detail",
                component: () => import("@/views/ProductDetail.vue"),


            },
            {
                path: "/user/profile",
                name: "user-info",
                component: () => import("@/views/Profile.vue"),

            },
            {
                path: "/user/cart",
                name: "user-cart",
                component: () => import("@/views/Cart.vue"),
            },
            {
                path: "/checkout",
                name: "Checkout",
                component: () => import("@/views/Checkout.vue"),
            },

            {
                path: "/payment-success/:id",
                name: "PaymentSuccess",
                component: () => import("@/views/PaymentSuccess.vue"),
            }

            // {
            //     path: "/shipping-address",
            //     name: "shipping-address",
            //     component: () => import("@/views/ShippingAddress.vue"),
            // },


        ]
    }, {
        path: "/admin",
        component: AdminLayout,
        children: [

            {
                path: "/",
                name: "admin",
                component: () => import("@/views/admin.vue"),
            },

            // {
            //     path: "product",
            //     component: Product,
            // },

            {
                path: "/import-receipt",
                name: "import-receipt",
                component: () => import("@/views/ImportReceipt.vue"),
                meta: {
                    requiresAuth: true,
                    employeeOnly: true
                }
            },
        ]
    },



    // {
    //     path: "/login",
    //     name: "login",
    //     component: () => import("@/views/LoginForm.vue"),
    //     meta: {
    //         hideSidebar: true
    //     }
    // },
    // {
    //     path: "/admin",
    //     name: "admin",
    //     component: () => import("@/views/admin.vue"),
    // },
    // {
    //     path: "/homepage",
    //     name: "homepage",
    //     component: () => import("@/views/homepage.vue"),
    //     meta: {
    //         hideSidebar: true
    //     }
    // },

    // {
    //     path: "/import-receipt",
    //     name: "import-receipt",
    //     component: () => import("@/views/ImportReceipt.vue"),
    //     meta: {
    //         requiresAuth: true,
    //         employeeOnly: true
    //     }
    // },
    // {
    //     path: "/product/:id",
    //     name: "product-detail",
    //     component: () => import("@/views/ProductDetail.vue"),
    //     meta: {
    //         hideSidebar: true
    //     }

    // },
    // {
    //     path: "/403",
    //     component: () => import("@/views/Forbidden.vue"),
    // }
];
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

router.beforeEach((to, from, next) => {
    const token = localStorage.getItem("token");

    if (to.meta.requiresAuth && !token) {
        return next("/login");
    }

    if (token) {

        const payload = jwtDecode(token);

        if (
            to.meta.employeeOnly &&
            payload.type !== "employee"
        ) {
            return next("/403");
        }

    }

    next();

});
export default router;
