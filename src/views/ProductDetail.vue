<template>



    <div class="container mt-5">

        <div class="row">

            <div class="col-lg-1">

                <ImageGallery :images="images" v-model="selectedImage" />

            </div>

            <div class="col-lg-6">

                <div class="image-box">

                    <img :src="selectedImage" class="img-fluid">

                </div>

            </div>

            <div class="col-lg-5">

                <h1 class="fw-bold mb-3">

                    {{ product.productName }}

                </h1>

                <h3 class="text-danger">

                    {{ formatPrice(product.price) }}

                </h3>

                <hr>

                <ColorSelector :colors="availableColors" v-model="selectedColor" />

                <SizeSelector :sizes="availableSizes" v-model="selectedSize" />



                <button class="btn btn-dark w-100 mt-4">

                    Add To Cart

                </button>

                <hr>

                <h5>Description</h5>

                <p>

                    {{ product.productDescription }}

                </p>

            </div>

        </div>

    </div>

</template>
<script>


import ImageGallery from "@/components/ImageGallery.vue";
import ColorSelector from "@/components/ColorSelector.vue";
import SizeSelector from "@/components/SizeSelector.vue";
// import QuantitySelector from "@/components/QuantitySelector.vue";

import shoeService from "@/services/shore.service";

export default {

    components: {

        ImageGallery,
        ColorSelector,
        SizeSelector,

    },

    data() {

        return {

            product: {},

            images: [],

            colors: [],

            sizes: [],

            variants: [],

            selectedImage: "",

            selectedColor: null,

            selectedSize: null,

            quantity: 1

        }

    },

    methods: {

        async loadData() {

            const res = await shoeService.getProductDetail(
                this.$route.params.id
            );
            console.log(res);
            console.log(res.variants);
            this.product = res.product;

            this.images = res.images;

            this.colors = res.colors;

            this.sizes = res.sizes;

            this.variants = res.variants;

            this.selectedImage = res.images[0].image_path;

            console.log("cỏlor", this.colors)

        },

        formatPrice(price) {

            return Number(price).toLocaleString("vi-VN") + " đ";

        }

    },

    mounted() {

        this.loadData();

    },
    computed: {

        availableSizes() {

            return this.sizes.map(size => {

                // Chưa chọn màu => tất cả size đều chọn được
                if (!this.selectedColor) {
                    return {
                        ...size,
                        disabled: false
                    };
                }

                const exist = this.variants.some(v =>
                    Number(v.color_id) === Number(this.selectedColor) &&
                    Number(v.size_id) === Number(size.id) &&
                    Number(v.stock) > 0
                );

                return {
                    ...size,
                    disabled: !exist
                };
            });

        },

        availableColors() {

            return this.colors.map(color => {

                // Chưa chọn size => tất cả màu đều chọn được
                if (!this.selectedSize) {
                    return {
                        ...color,
                        disabled: false
                    };
                }

                const exist = this.variants.some(v =>
                    Number(v.color_id) === Number(color.id) &&
                    Number(v.size_id) === Number(this.selectedSize) &&
                    Number(v.stock) > 0
                );

                return {
                    ...color,
                    disabled: !exist
                };
            });

        }

    },
    watch: {

        selectedColor(newColor) {

            if (!newColor || !this.selectedSize) return;

            const exist = this.variants.some(v =>
                Number(v.color_id) === Number(newColor) &&
                Number(v.size_id) === Number(this.selectedSize) &&
                Number(v.stock) > 0
            );

            if (!exist) {
                this.selectedSize = null;
            }

        },

        selectedSize(newSize) {

            if (!newSize || !this.selectedColor) return;

            const exist = this.variants.some(v =>
                Number(v.color_id) === Number(this.selectedColor) &&
                Number(v.size_id) === Number(newSize) &&
                Number(v.stock) > 0
            );

            if (!exist) {
                this.selectedColor = null;
            }

        }

    }

}

</script>