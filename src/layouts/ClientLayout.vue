<script>
import HeaderClient from "@/components/HeaderClient.vue";
export default {
    components: {
        HeaderClient
    },
}
</script>
<template>
    <HeaderClient />
    <div class="wrapper">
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