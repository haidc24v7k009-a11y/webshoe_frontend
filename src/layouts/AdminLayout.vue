<script>
import SideBar from "@/components/SideBar.vue";
import HearderBar from "@/components/HeaderBar.vue";
export default {
    components: {
        SideBar,
        HearderBar
    },
}
</script>
<template>
    <div class="wrapper">

        <SideBar v-if="!$route.meta.hideSidebar" />
        <div class="main" style="background-color: white;">
            <!-- <HearderBar v-if="!$route.meta.hideSidebar" /> -->
            <router-view />
        </div>
    </div>
</template>
<style>
.page {
    max-width: 400px;
    margin: auto;
}
</style>