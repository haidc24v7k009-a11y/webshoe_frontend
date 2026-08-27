<template>
    <div class="container mt-5">
        <div class="row">
            <div class="col-lg-1">
                <ImageGallery :images="images" v-model="selectedImage" />
            </div>

            <div class="col-lg-6">
                <div class="image-box" @mousemove="zoomImage" @mouseleave="resetZoom" :style="zoomStyle">

                    <img :src="selectedImage" class="main-image" :class="{ 'zoom-active': isZooming }">

                </div>
            </div>

            <div class="col-lg-5">
                <h1 class="fw-bold mb-3">
                    {{ product.productName }}
                </h1>

                <h3 class="text-danger">
                    {{ formatPrice(product.price) }}
                </h3>

                <hr />

                <ColorSelector :colors="availableColors" v-model="selectedColor" />

                <SizeSelector :sizes="availableSizes" v-model="selectedSize" />

                <div class="mt-4">

                    <h6 class="fw-bold mb-3">
                        Số lượng
                    </h6>

                    <div class="d-flex align-items-center">

                        <div class="quantity-selector me-3">

                            <button @click="decreaseQuantity" :disabled="productOutOfStock || quantity <= 1">
                                -
                            </button>

                            <span>
                                {{ quantity }}
                            </span>

                            <button @click="increaseQuantity" :disabled="productOutOfStock || quantity >= currentStock">
                                +
                            </button>

                        </div>

                        <span v-if="!productOutOfStock && selectedVariant" class="text-secondary">
                            Kho:
                            <strong>{{ currentStock }}</strong>
                        </span>

                        <span v-if="productOutOfStock" class="text-danger fw-semibold">
                            Hết hàng
                        </span>

                    </div>

                </div>

                <button class="btn btn-dark w-100 mt-4" @click="addToCart"
                    :disabled="!selectedVariant || currentStock === 0">
                    <i class="bi bi-cart3"></i>
                    Thêm vào giỏ hàng
                </button>

                <hr />

                <h5>Mô tả</h5>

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
import Swal from "sweetalert2";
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

            quantity: 1,

            zoomX: 50,

            zoomY: 50,

            isZooming: false
        };
    },

    methods: {
        async loadData() {
            const res = await shoeService.getProductDetail(this.$route.params.id);
            console.log(res);
            console.log(res.variants);
            this.product = res.product;

            this.images = res.images;

            this.colors = res.colors;

            this.sizes = res.sizes;

            this.variants = res.variants;

            this.selectedImage = res.images[0].image_path;

            console.log("cỏlor", this.colors);
        },

        formatPrice(price) {
            return Number(price).toLocaleString("vi-VN") + " đ";
        },

        async addToCart() {
            if (!this.selectedColor) {
                Swal.fire({
                    icon: "warning",

                    title: "Please select a color.",
                });

                return;
            }

            if (!this.selectedSize) {
                Swal.fire({
                    icon: "warning",

                    title: "Please select a size.",
                });

                return;
            }

            if (!this.selectedVariant) {
                Swal.fire({
                    icon: "warning",

                    title: "Product variant not found.",
                });

                return;
            }

            if (this.quantity > this.currentStock) {
                Swal.fire({
                    icon: "warning",

                    title: "Quantity exceeds stock.",
                });

                return;
            }

            try {
                const res = await shoeService.addToCart({
                    product_id: this.product.id,

                    color_id: this.selectedColor,

                    size_id: this.selectedSize,

                    quantity: this.quantity,
                });

                if (res.status === 200) {
                    window.dispatchEvent(
                        new Event("cart-updated")
                    );
                    Swal.fire({
                        toast: true,
                        position: "top-end",
                        icon: "success",
                        title: "Đã thêm vào giỏ hàng",
                        showConfirmButton: false,
                        timer: 1500,
                        timerProgressBar: true,
                        width: "300px",
                        padding: "12px",
                        customClass: {
                            popup: "ssense-alert"
                        }
                    });
                }
            } catch (error) {
                console.log(error);
            }
        },

        increaseQuantity() {
            if (this.quantity < this.currentStock) {
                this.quantity++;
            }
        },

        decreaseQuantity() {
            if (this.quantity > 1) {
                this.quantity--;
            }
        },


        zoomImage(event) {

            const box = event.currentTarget;

            const rect = box.getBoundingClientRect();

            this.zoomX = ((event.clientX - rect.left) / rect.width) * 100;

            this.zoomY = ((event.clientY - rect.top) / rect.height) * 100;

            this.isZooming = true;

        },

        resetZoom() {

            this.isZooming = false;

        }
    },

    mounted() {
        this.loadData();
    },
    computed: {

        availableSizes() {

            return this.sizes.map(size => {

                // Toàn bộ sản phẩm hết hàng
                if (this.productOutOfStock) {

                    return {
                        ...size,
                        disabled: true
                    };

                }

                // Chưa chọn màu
                if (!this.selectedColor) {

                    const hasStock = this.variants.some(
                        v =>
                            Number(v.size_id) === Number(size.id) &&
                            Number(v.stock) > 0
                    );

                    return {
                        ...size,
                        disabled: !hasStock
                    };

                }

                // Đã chọn màu
                const hasStock = this.variants.some(
                    v =>
                        Number(v.color_id) === Number(this.selectedColor) &&
                        Number(v.size_id) === Number(size.id) &&
                        Number(v.stock) > 0
                );

                return {
                    ...size,
                    disabled: !hasStock
                };

            });

        },

        availableColors() {

            return this.colors.map(color => {

                // Toàn bộ sản phẩm hết hàng
                if (this.productOutOfStock) {

                    return {
                        ...color,
                        disabled: true
                    };

                }

                // Chưa chọn size
                if (!this.selectedSize) {

                    const hasStock = this.variants.some(
                        v =>
                            Number(v.color_id) === Number(color.id) &&
                            Number(v.stock) > 0
                    );

                    return {
                        ...color,
                        disabled: !hasStock
                    };

                }

                // Đã chọn size
                const hasStock = this.variants.some(
                    v =>
                        Number(v.color_id) === Number(color.id) &&
                        Number(v.size_id) === Number(this.selectedSize) &&
                        Number(v.stock) > 0
                );

                return {
                    ...color,
                    disabled: !hasStock
                };

            });

        },

        selectedVariant() {

            if (!this.selectedColor || !this.selectedSize) {
                return null;
            }

            return this.variants.find(
                v =>
                    Number(v.color_id) === Number(this.selectedColor) &&
                    Number(v.size_id) === Number(this.selectedSize)
            );

        },

        currentStock() {

            if (!this.selectedVariant) {
                return 0;
            }

            return Number(this.selectedVariant.stock);

        },

        productOutOfStock() {

            if (!this.variants || this.variants.length === 0) {
                return true;
            }

            return this.variants.every(
                variant => Number(variant.stock) <= 0
            );

        },

        zoomStyle() {

            if (!this.isZooming) {
                return {};
            }

            return {
                backgroundImage: `url(${this.selectedImage})`,
                backgroundPosition: `${this.zoomX}% ${this.zoomY}%`
            };

        }

    },
    watch: {

        selectedColor(newColor) {

            if (!newColor || !this.selectedSize) {
                return;
            }

            const exist = this.variants.some(
                v =>
                    Number(v.color_id) === Number(newColor) &&
                    Number(v.size_id) === Number(this.selectedSize)
            );

            if (!exist) {
                this.selectedSize = null;
            }

            this.quantity = 1;

        },

        selectedSize(newSize) {

            if (!newSize || !this.selectedColor) {
                return;
            }

            const exist = this.variants.some(
                v =>
                    Number(v.color_id) === Number(this.selectedColor) &&
                    Number(v.size_id) === Number(newSize)
            );

            if (!exist) {
                this.selectedColor = null;
            }

            this.quantity = 1;

        }

    }
};
</script>

<style scoped>
.quantity-selector {

    display: flex;

    align-items: center;

    border: 1px solid #ddd;

    border-radius: 999px;

    overflow: hidden;

}

.quantity-selector button {

    width: 42px;

    height: 42px;

    border: none;

    background: white;

    transition: .2s;

}

.quantity-selector button:hover:not(:disabled) {

    background: #111;

    color: white;

}

.quantity-selector button:disabled {

    opacity: .4;

    cursor: not-allowed;

}

.quantity-selector span {

    width: 50px;

    text-align: center;

    font-weight: 600;

}

.image-box {

    height: 650px;

    display: flex;

    justify-content: center;

    align-items: center;

    background: #f7f7f7;

    border-radius: 20px;

    overflow: hidden;

    background-repeat: no-repeat;

    background-size: 200%;

    background-position: center;

}

.image-box img {

    width: 100%;

    height: 100%;

    max-height: 580px;

    object-fit: contain;

    transition: opacity .2s;

}



.main-image.zoom-active {

    opacity: 0;

}
</style>