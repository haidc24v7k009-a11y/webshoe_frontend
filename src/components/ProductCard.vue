<template>
    <div class="card product-card border-0">
        <img :src="product.ProductImages?.[0]?.image_path" class="card-img-top" :alt="product.productName" />

        <div class="card-body px-0">
            <h6 class="fw-bold mb-1">
                {{ product.brandName }}
            </h6>

            <h4 class="fw-bold mb-2">
                {{ product.productName }}
            </h4>

            <div class="d-flex justify-content-between align-items-center">
                <span class="fw-bold">${{ product.price }}</span>

                <button class="btn btn-dark btn-sm">
                    View
                </button>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        product: {
            type: Object,
            required: true
        },

    },

    emits: ["update:modelValue"]
}
</script>

<style scoped>
.product-card {
    transition: .3s;
    cursor: pointer;
}

.product-card:hover {
    transform: translateY(-6px);
}

.product-card img {
    background: #f6f6f6;
    height: 300px;
    object-fit: contain;
    padding: 20px;
}
</style>