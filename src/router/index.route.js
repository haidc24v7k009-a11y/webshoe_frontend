import { createWebHistory, createRouter } from "vue-router";

const routes = [
    // {
    //     path: "/",
    //     name: "shoe",
    //     component: Shoe,
    // },

    {
        path: "/login",
        name: "login",
        component: () => import("@/views/LoginForm.vue"),
        meta: {
            hideSidebar: true
        }
    },
    {
        path: "/admin",
        name: "admin",
        component: () => import("@/views/admin.vue"),
    },
    {
        path: "/homepage",
        name: "homepage",
        component: () => import("@/views/homepage.vue"),
    },

    {
        path: "/import-receipt",
        name: "import-receipt",
        component: () => import("@/views/ImportReceipt.vue"),
    },
];
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

router.beforeEach((to, from, next) => {
    const token = localStorage.getItem("token");

    if (to.meta.requiresAuth && !token) {
        console.log("Chưa đăng nhập");
        next("/login");
        return;
    }

    console.log("Cho phép truy cập");
    next();
});
export default router;
