<template>

    <HeaderClient />

    <div class="container mt-4 ">

        <div class="row">

            <!-- Sidebar -->

            <div class="col-lg-2">

                <SideBarClient />

            </div>

            <!-- Products -->

            <div class="col-lg-10">

                <div class="row g-4">

                    <div class="col-md-6 col-lg-4" v-for="item in shoes" :key="item.id">

                        <router-link :to="`/product/${item.id}`" class="text-decoration-none text-dark">
                            <ProductCard :product="item" />
                        </router-link>

                    </div>

                </div>

            </div>

        </div>

    </div>

</template>

<script>
import SideBarClient from '@/components/SideBarClient.vue';
import ProductCard from '@/components/ProductCard.vue';
import shoeService from "@/services/shore.service";

export default {
    components: {
        SideBarClient,
        ProductCard
    },
    data() {
        return {
            shoes: []
        }
    },

    methods: {
        async init() {
            try {
                const response = await shoeService.getAll();


                console.log(response.data);
                console.log(response.data[0]);

                this.shoes = response.data;   // <-- lấy đúng mảng sản phẩm

            } catch (error) {
                console.error(error);
                throw error
            }
        }
    },
    async mounted() {
        await this.init();
    },
}
</script>

<style>
body {

    font-family: Arial, Helvetica, sans-serif;

    background: white;

    color: #111;
}




/* Sidebar */

.sidebar {

    padding-left: 30px;

    margin-top: 30px;
}

.sidebar h1 {

    font-size: 58px;

    line-height: 58px;

    margin-top: 10px;

    margin-bottom: 30px;
}

.sidebar li {

    margin-bottom: 10px;
}

.sidebar a {

    color: #777;

    text-decoration: none;

    transition: .3s;
}

.sidebar a:hover {

    color: #000;
}


/* Product */

.product-card {

    cursor: pointer;

    transition: .3s;
}

.product-card:hover {

    transform: translateY(-8px);
}

.product-image {

    background: #f5f5f5;

    height: 330px;

    display: flex;

    justify-content: center;

    align-items: center;

    overflow: hidden;
}

.product-image img {

    width: 85%;

    transition: .4s;
}

.product-card:hover img {

    transform: scale(1.08);
}

.product-card h6 {

    margin-top: 18px;

    font-weight: 700;

    letter-spacing: 1px;
}

.product-card p {

    color: #666;

    margin-bottom: 8px;

    font-size: 14px;
}

.product-card span {

    font-weight: 700;
}
</style>