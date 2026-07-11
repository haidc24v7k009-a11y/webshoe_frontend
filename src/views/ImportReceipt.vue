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

                <div class="row">

                    <div class="col-md-3">
                        <ProductSelect :product="products" v-model="importForm.product_id"></ProductSelect>
                    </div>

                    <div class="col-md-2">
                        <ColorSelect :color="colors" v-model="importForm.color_id"></ColorSelect>
                    </div>

                    <div class="col-md-2">
                        <SizeSelect :size="sizes" v-model="importForm.size_id"></SizeSelect>
                    </div>

                    <div class="col-md-2">
                        <label>Giá nhập</label>

                        <input type="number" class="form-control" v-model.number="detail.price">
                    </div>

                    <div class="col-md-2">
                        <label>Số lượng</label>

                        <input type="number" class="form-control" v-model.number="detail.quantity">
                    </div>

                    <div class="col-md-1 d-flex align-items-end">
                        <button class="btn btn-success w-100" @click="addProduct">
                            +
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
                            <td>{{ item.sizeName }}</td>
                            <td>{{ item.price }}</td>
                            <td>{{ item.quantity }}</td>
                            <td>{{ item.price * item.quantity }}</td>

                            <td>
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
    </div>
</template>

<script>

import ColorSelect from '@/components/ColorSelect.vue';
import ProductSelect from '@/components/ProductSelect.vue';
import SizeSelect from '@/components/SizeSelect.vue';
import SupplierSelect from '@/components/SupplierSelect.vue';
import AdminService from '@/services/admin.service';
export default {
    components: {
        ColorSelect,
        ProductSelect,
        SizeSelect,
        SupplierSelect
    },
    data() {
        return {

            suppliers: [],
            products: [],
            colors: [],
            sizes: [],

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

            details: []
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
            } catch (error) {
                throw error
            }
        },
        addProduct() {

            this.details.push({
                ...this.detail,

                productName: "",
                colorName: "",
                sizeName: ""
            });

            this.detail = {
                product_id: "",
                color_id: "",
                size_id: "",
                price: 0,
                quantity: 1
            };
        },

        removeProduct(index) {
            this.details.splice(index, 1);
        },

        saveImport() {

            const data = {
                ...this.importForm,
                details: this.details
            };

            console.log(data);

            // Gọi API tại đây
        }

    },
    async mounted() {
        await this.init();
    }

};
</script>