<template>
    <div class="container py-5">

        <h1 class="text-center fw-bold mb-5">
            Tài Khoản Của Tôi
        </h1>

        <div class="card shadow-sm border-0">

            <div class="row g-0">

                <div class="col-lg-3 border-end">

                    <ProfileSidebar :user="user" :current-tab="currentTab" @reload-user="loadProfile"
                        @change-tab="changeTab" />

                </div>

                <div class="col-lg-9">

                    <PersonalInfo :user="user" @reload-user="loadProfile" v-if="currentTab === 'profile'" />
                    <ShippingAddress v-if="currentTab === 'address'" />

                </div>

            </div>

        </div>

        <OrderTable class="mt-4" />

    </div>
</template>

<script>

import ProfileSidebar from "@/components/profile/ProfileSidebar.vue";
import PersonalInfo from "@/components/profile/PersonalInfo.vue";
import OrderTable from "@/components/profile/OrderTable.vue";
import ShippingAddress from "@/components/profile/ShippingAddress.vue";
import UserService from "@/services/auth.service";

export default {

    components: {
        ProfileSidebar,
        PersonalInfo,
        OrderTable,
        ShippingAddress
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
                avatar: ""
            }

        };
    },
    methods: {
        async loadProfile() {
            try {
                const res = await UserService.userInfo();
                if (res.errCode === 0) {

                    this.user = res.data;
                } else {

                    alert(res.message);
                }
            } catch (e) {

                console.log(e);
            }
        },
        changeTab(tab) {
            console.log("Changing tab to:", tab);
            this.currentTab = tab;

        }

    },
    mounted() {
        this.loadProfile();
    }
};
</script>