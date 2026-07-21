<template>
    <div class="container mt-4">
        <div class="card shadow">
            <div class="card-header bg-primary text-white">
                <h4 class="mb-0">Danh sách phiếu nhập</h4>
            </div>

            <div class="card-body">
                <table class="table table-bordered table-hover align-middle">
                    <thead class="table-light">
                        <tr>
                            <th>Mã phiếu</th>
                            <th>Nhà cung cấp</th>
                            <th>Nhân viên</th>
                            <th>Ngày nhập</th>
                            <th>Tổng tiền</th>
                            <th>Trạng thái</th>
                            <th>Thao tác</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr v-for="receipt in importReceipts" :key="receipt.id">
                            <td>#{{ receipt.id }}</td>

                            <td>
                                {{ receipt.Supplier?.supplierName }}
                            </td>

                            <td>
                                {{ receipt.Employee?.full_name }}
                            </td>

                            <td>
                                {{ formatDate(receipt.import_date) }}
                            </td>

                            <td>
                                {{ formatCurrency(receipt.total) }}
                            </td>

                            <td>
                                <span class="badge" :class="receipt.status === true
                                    ? 'bg-success'
                                    : 'bg-warning text-dark'
                                    ">
                                    {{
                                        receipt.status === true
                                            ? "Đã xác nhận"
                                            : "Chờ xác nhận"
                                    }}
                                </span>

                            </td>

                            <td>
                                <button class="btn btn-info btn-sm" @click="showDetail(receipt)">
                                    Chi tiết
                                </button>
                            </td>
                        </tr>

                        <tr v-if="importReceipts.length === 0">
                            <td colspan="7" class="text-center">
                                Không có phiếu nhập
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Modal chi tiết -->
        <div class="modal fade" id="receiptDetailModal" tabindex="-1" ref="detailModal">
            <div class="modal-dialog modal-xl">
                <div class="modal-content" v-if="selectedReceipt">
                    <div class="modal-header">
                        <h5 class="modal-title">
                            Chi tiết phiếu nhập #{{ selectedReceipt.id }}
                        </h5>

                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>

                    <div class="modal-body">
                        <!-- Thông tin phiếu -->
                        <div class="row mb-4">
                            <div class="col-md-6">
                                <p>
                                    <strong>Nhà cung cấp:</strong>
                                    {{ selectedReceipt.Supplier?.supplierName }}
                                </p>

                                <p>
                                    <strong>Nhân viên:</strong>
                                    {{ selectedReceipt.Employee?.full_name }}
                                </p>

                                <p>
                                    <strong>Ngày nhập:</strong>
                                    {{ formatDate(selectedReceipt.import_date) }}
                                </p>
                            </div>

                            <div class="col-md-6">
                                <p>
                                    <strong>Ngày xác nhận:</strong>
                                    {{
                                        selectedReceipt.confirm_date
                                            ? formatDate(selectedReceipt.confirm_date)
                                            : "Chưa xác nhận"
                                    }}
                                </p>

                                <p>
                                    <strong>Ghi chú:</strong>
                                    {{ selectedReceipt.note || "Không có" }}
                                </p>
                            </div>
                        </div>

                        <!-- Chi tiết sản phẩm -->
                        <h5>Danh sách sản phẩm</h5>

                        <table class="table table-bordered">
                            <thead>
                                <tr>
                                    <th>Sản phẩm</th>
                                    <th>Màu</th>
                                    <th>Size</th>
                                    <th>Số lượng</th>
                                    <th>Đơn giá</th>
                                    <th>Thành tiền</th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr v-for="detail in selectedReceipt.ImportReceiptDetails" :key="detail.id">
                                    <td>
                                        {{ detail.Product?.productName }}
                                    </td>

                                    <td>
                                        {{ detail.Color?.colorName }}
                                    </td>

                                    <td>
                                        {{ detail.Size?.sizeNumber }}
                                    </td>

                                    <td>
                                        {{ detail.quantity }}
                                    </td>

                                    <td>
                                        {{ formatCurrency(detail.import_price) }}
                                    </td>

                                    <td>
                                        {{ formatCurrency(detail.subtotal) }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        <div class="text-end">
                            <h5>
                                Tổng tiền:
                                <span class="text-danger">
                                    {{ formatCurrency(selectedReceipt.total) }}
                                </span>
                            </h5>
                        </div>
                    </div>

                    <div class="modal-footer">
                        <button class="btn btn-success" @click="confirmReceipt">
                            Xác nhận phiếu nhập
                        </button>

                        <button class="btn btn-secondary" data-bs-dismiss="modal">
                            Đóng
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import { Modal } from "bootstrap";
import AdminService from "@/services/admin.service";

export default {
    data() {
        return {
            importReceipts: [],
            selectedReceipt: null,
            modal: null
        };
    },

    async mounted() {
        await this.getImportReceipts();

        this.modal = new Modal(
            document.getElementById("receiptDetailModal")
        );
    },

    methods: {
        async getImportReceipts() {
            try {
                const response =
                    await AdminService.initInportReceipt();

                this.importReceipts = response.importReceipts;
                console.log(this.importReceipts)
            } catch (error) {
                console.error(error);
            }
        },

        showDetail(receipt) {
            this.selectedReceipt = receipt;
            this.modal.show();
        },

        async confirmReceipt() {
            try {
                await AdminService.confirmImportReceipt(
                    this.selectedReceipt.id
                );

                this.modal.hide();

                // Load lại danh sách
                await this.getImportReceipts();
            } catch (error) {
                console.error(error);
            }
        },

        formatCurrency(value) {
            return Number(value).toLocaleString("vi-VN") + " ₫";
        },

        formatDate(date) {
            if (!date) return "";

            return new Date(date).toLocaleDateString("vi-VN");
        }
    }
};
</script>