<template>
    <div class="container mt-4">
        <div class="card shadow">

            <div class="card-header bg-primary text-white">
                <h4>Phiếu nhập hàng</h4>
            </div>

            <div class="card-body">

                <!-- Thông tin phiếu nhập -->
                <div class="row">

                    <div class="col-md-6">
                        <SupplierSelect :supplier="suppliers" v-model="importForm.supplier_id"></SupplierSelect>
                    </div>

                    <div class="col-md-6">
                        <label class="form-label">Ngày nhập</label>

                        <input type="date" class="form-control" v-model="importForm.import_date">
                    </div>

                </div>

                <div class="mt-3">
                    <label class="form-label">Ghi chú</label>

                    <textarea class="form-control" rows="3" v-model="importForm.note"></textarea>
                </div>

                <hr>

                <h5>Thêm sản phẩm</h5>

                <div class="row g-3">

                    <div class="col-md-3">
                        <ProductSelect :product="products" v-model="detail.product_id" />
                    </div>

                    <div class="col-md-3">
                        <ColorSelect :color="colors" v-model="detail.color_id" />
                    </div>

                    <div class="col-md-2">
                        <SizeSelect :size="sizes" v-model="detail.size_id" />
                    </div>

                    <div class="col-md-2">
                        <label class="form-label">Giá nhập</label>
                        <input type="number" class="form-control" v-model.number="detail.price">
                    </div>

                    <div class="col-md-1">
                        <label class="form-label">Số lượng</label>
                        <input type="number" class="form-control" v-model.number="detail.quantity">
                    </div>

                    <div class="col-md-1 d-flex align-items-end">
                        <button type="button" class="btn w-100"
                            :class="editingIndex === null ? 'btn-success' : 'btn-warning'"
                            @click="editingIndex === null ? addProduct() : updateProduct()">
                            {{ editingIndex === null ? '+' : 'Cập nhật' }}
                        </button>
                    </div>
                </div>

                <hr>

                <!-- Danh sách sản phẩm -->
                <table class="table table-bordered table-hover">

                    <thead class="table-dark">
                        <tr>
                            <th>STT</th>
                            <th>Sản phẩm</th>
                            <th>Màu</th>
                            <th>Size</th>
                            <th>Giá nhập</th>
                            <th>SL</th>
                            <th>Thành tiền</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>

                        <tr v-for="(item, index) in details" :key="index">
                            <td>{{ index + 1 }}</td>
                            <td>{{ item.productName }}</td>
                            <td>{{ item.colorName }}</td>
                            <td>{{ item.sizeNumber }}</td>
                            <td>{{ item.price }}</td>
                            <td>{{ item.quantity }}</td>
                            <td>{{ item.price * item.quantity }}</td>

                            <td>
                                <button class="btn btn-warning btn-sm me-2" @click="editProduct(index)">
                                    Sửa
                                </button>

                                <button class="btn btn-danger btn-sm" @click="removeProduct(index)">
                                    Xóa
                                </button>
                            </td>
                        </tr>

                    </tbody>

                </table>

                <div class="text-end">
                    <h4>
                        Tổng tiền :
                        {{ totalPrice }}
                    </h4>
                </div>

                <div class="text-end">
                    <button class="btn btn-primary" @click="saveImport">
                        Lưu phiếu nhập
                    </button>
                </div>

            </div>

        </div>
        <div class="row">
            <div class="col-12">
                <div class="card">
                    <div class="card-header">
                        <h5 class="card-title mb-0">Empty card</h5>
                    </div>
                    <div class="card-body">
                        <TableImportReceipt />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>

import ColorSelect from '@/components/ColorSelect.vue';
import ProductSelect from '@/components/ProductSelect.vue';
import SizeSelect from '@/components/SizeSelect.vue';
import SupplierSelect from '@/components/SupplierSelect.vue';
import TableImportReceipt from '@/components/TableImportReceipt.vue';
import Swal from 'sweetalert2'
import AdminService from '@/services/admin.service';

export default {
    components: {
        ColorSelect,
        ProductSelect,
        SizeSelect,
        SupplierSelect,
        TableImportReceipt

    },
    data() {
        return {

            suppliers: [],
            products: [],
            colors: [],
            sizes: [],
            brands: [],
            categories: [],

            importForm: {
                supplier_id: "",
                import_date: "",
                note: ""
            },

            detail: {
                product_id: "",
                color_id: "",
                size_id: "",
                price: 0,
                quantity: 1
            },

            details: [],
            editingIndex: null
        };
    },

    computed: {

        totalPrice() {
            return this.details.reduce((sum, item) => {
                return sum + item.price * item.quantity;
            }, 0);
        }

    },

    methods: {
        async init() {
            try {
                let response = await AdminService.initInportReceipt()
                console.log(response)
                this.suppliers = response.suppliers;
                this.products = response.products;
                this.colors = response.colors;
                this.sizes = response.sizes;
                this.brands = response.brands
                this.categories = response.categories
                console.log(this.brands, this.categories)
            } catch (error) {
                throw error
            }
        },
        addProduct() {
            const product = this.products.find(
                item => Number(item.id) === Number(this.detail.product_id)
            );

            const color = this.colors.find(
                item => Number(item.id) === Number(this.detail.color_id)
            );

            const size = this.sizes.find(
                item => Number(item.id) === Number(this.detail.size_id)
            );

            // const brand = this.brands.find(
            //     item => Number(item.id) === Number(this.detail.brand_id)
            // );

            // const category = this.categories.find(
            //     item => Number(item.id) === Number(this.detail.category_id)
            // );

            this.details.push({
                ...this.detail,

                productName: product?.productName || "",
                colorName: color?.colorName || "",
                sizeNumber: size?.sizeNumber || "",
                // brandName: brand?.brandName || "",
                // categoryName: category?.categoryName || ""
            });

            this.detail = {
                // category_id: "",
                // brand_id: "",
                product_id: "",
                color_id: "",
                size_id: "",
                price: 0,
                quantity: 1
            };
            this.resetDetail();
        },

        removeProduct(index) {
            this.details.splice(index, 1);
        },

        editProduct(index) {
            this.editingIndex = index;

            // Copy dữ liệu lên form
            this.detail = {
                category_id: this.details[index].category_id,
                brand_id: this.details[index].brand_id,
                product_id: this.details[index].product_id,
                color_id: this.details[index].color_id,
                size_id: this.details[index].size_id,
                price: this.details[index].price,
                quantity: this.details[index].quantity
            };
        },

        updateProduct() {
            const product = this.products.find(
                item => Number(item.id) === Number(this.detail.product_id)
            );

            const color = this.colors.find(
                item => Number(item.id) === Number(this.detail.color_id)
            );

            const size = this.sizes.find(
                item => Number(item.id) === Number(this.detail.size_id)
            );

            // const brand = this.brands.find(
            //     item => Number(item.id) === Number(this.detail.brand_id)
            // );

            // const category = this.categories.find(
            //     item => Number(item.id) === Number(this.detail.category_id)
            // );

            this.details[this.editingIndex] = {
                ...this.detail,
                productName: product?.productName || "",
                colorName: color?.color_name || "",
                sizeName: size?.size_name || "",
                // brandName: brand?.brandName || "",
                // categoryName: category?.categoryName || ""
            };

            this.resetDetail();
        },

        resetDetail() {
            this.detail = {
                category_id: "",
                brand_id: "",
                product_id: "",
                color_id: "",
                size_id: "",
                price: 0,
                quantity: 1
            };

            this.editingIndex = null;
        },

        async saveImport() {
            try {
                const data = {
                    ...this.importForm,
                    details: this.details
                };

                console.log("DATA:", data);

                const response =
                    await AdminService.createImportReceipt(data);

                console.log(response);

                Swal.fire({
                    title: "Thành công",
                    text: "Tạo phiếu nhập thành công",
                    icon: "success"
                });

            } catch (error) {
                Swal.fire({
                    title: "Lỗi",
                    text:
                        error.response?.data?.message ||
                        "Tạo phiếu nhập thất bại",
                    icon: "error"
                });
                console.error(error);
                throw (error);

            }
        }

    },
    async mounted() {
        await this.init();
    }

};
</script>