<template>
    <div class="container mt-5">
        <div class="card shadow">
            <div class="card-header bg-primary text-white">
                <h3>Add New Product</h3>
            </div>

            <div class="card-body">
                <form @submit.prevent="createProduct" enctype="multipart/form-data">
                    <div class="mb-3">
                        <label class="form-label">Product Name</label>
                        <input v-model="product.productName" type="tex  t" class="form-control"
                            placeholder="Enter product name" required />
                    </div>

                    <!-- Category + Brand -->
                    <div class="row">
                        <div class="col-md-6 mb-3">

                            <CategorySelect :category="categories" v-model="product.category_id" />
                        </div>

                        <div class="col-md-6 mb-3">


                            <BrandSelect :brand="brands" v-model="product.brand_id" />
                        </div>
                    </div>

                    <!-- Price -->
                    <div class="mb-3">
                        <label class="form-label">Price</label>
                        <input v-model="product.price" type="number" class="form-control" placeholder="0" />
                    </div>

                    <!-- Description -->
                    <div class="mb-3">
                        <label class="form-label">Description</label>
                        <textarea v-model="product.productDescription" rows="5" class="form-control"
                            placeholder="Description"></textarea>
                    </div>

                    <!-- Featured + Status -->
                    <div class="row">
                        <div class="col-md-6">
                            <label class="form-label">Featured</label>

                            <select v-model="product.featured" class="form-select">
                                <option :value="1">Yes</option>
                                <option :value="0">No</option>
                            </select>
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">Status</label>

                            <select v-model="product.status" class="form-select">
                                <option :value="1">Active</option>
                                <option :value="0">Inactive</option>
                            </select>
                        </div>
                    </div>

                    <!-- Upload Image -->
                    <div class="mt-4">
                        <label class="form-label">Product Images</label>

                        <input ref="imageInput" type="file" multiple class="form-control" accept="image/*"
                            @change="handleImageChange" />

                        <small class="text-muted">
                            You can upload multiple images.
                        </small>
                    </div>

                    <!-- Preview -->
                    <div class="row mt-3">
                        <div v-for="(image, index) in previewImages" :key="index" class="col-md-3 mb-3">
                            <img :src="image" class="img-thumbnail" style="
                                    width: 100%;
                                    height: 180px;
                                    object-fit: cover;
                                " />
                        </div>
                    </div>

                    <!-- Button -->

                    <!-- Button -->
                    <div class="mt-4">
                        <button type="submit" class="btn btn-success">
                            Save Product
                        </button>

                        <button type="button" class="btn btn-secondary ms-2" @click="resetForm">
                            Reset
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script>
import BrandSelect from '@/components/BrandSelect.vue';
import CategorySelect from '@/components/CategorySelect.vue';
import AdminService from "@/services/admin.service";
import Swal from 'sweetalert2'


export default {
    components: {
        BrandSelect,
        CategorySelect
    },
    data() {
        return {
            categories: [],
            brands: [],

            product: {
                productName: "",
                category_id: "",
                brand_id: "",
                price: "",
                productDescription: "",
                featured: 0,
                status: 1
            },
            images: [],
            previewImages: []
        }
    },
    methods: {
        async init() {
            try {
                let response = await AdminService.initInportReceipt()
                console.log(response)
                console.log(response.categories)
                this.brands = response.brands
                this.categories = response.categories

            } catch (error) {
                throw error
            }
        },

        resetForm() {

            this.product = {
                productName: "",
                category_id: "",
                brand_id: "",
                price: "",
                product_description: "",
                featured: 0,
                status: 1
            };

            this.images = [];

            this.previewImages = [];

            // reset input file
            this.$refs.imageInput.value = "";
        },
        handleImageChange(event) {

            const files = Array.from(event.target.files);

            this.images = files;
            this.previewImages = [];

            files.forEach((file) => {
                const reader = new FileReader();

                reader.onload = (e) => {
                    this.previewImages.push(e.target.result)
                }
                reader.readAsDataURL(file);
            })
        },
        async createProduct() {
            try {

                let formData = new FormData();

                formData.append(
                    "productName",
                    this.product.productName
                );

                formData.append(
                    "category_id",
                    this.product.category_id
                );

                formData.append(
                    "brand_id",
                    this.product.brand_id
                );

                formData.append(
                    "price",
                    this.product.price
                );

                formData.append(
                    "productDescription",
                    this.product.productDescription
                );

                formData.append(
                    "featured",
                    this.product.featured
                );

                formData.append(
                    "status",
                    this.product.status
                );
                //them nhieu anh

                this.images.forEach((image) => {
                    formData.append(
                        "images", image
                    )
                })

                for (const pair of formData.entries()) {
                    console.log(pair[0], pair[1]);
                }


                console.log("IMAGES", this.images);

                const response = await AdminService.createProduct(formData);
                console.log(response);

                Swal.fire({
                    title: "Thành công",
                    text: "Thêm sản phẩm thành công",
                    icon: "success"
                });

                this.resetForm();
            } catch (error) {

                Swal.fire({
                    title: "Lỗi",
                    text: error.response?.data?.message || error.message,
                    icon: "error"
                });

                console.log(error);
            }
        }
    },
    async mounted() {
        await this.init();
    },
}

</script>
