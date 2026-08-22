<template>
    <div class="d-flex justify-content-between align-items-center mx-4 mb-4">
        <div>
            <h2 class="fw-bold mb-1">Địa chỉ giao hàng</h2>

            <p class="text-secondary mb-0">Quản lý địa chỉ giao hàng của bạn.</p>
        </div>

        <button class="btn btn-dark" @click="openCreateModal">

            Thêm địa chỉ giao hàng

        </button>
    </div>

    <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-dark"></div>
    </div>

    <div v-else-if="addresses.length === 0" class="text-center py-5">
        <i class="bi bi-box-seam-fill fa-3x text-secondary mb-3"></i>

        <h5>Chưa có địa chỉ giao hàng</h5>

        <p class="text-secondary">Thêm mới địa chỉ giao hàng của bạn.</p>
    </div>

    <ShippingAddressCard v-for="item in addresses" :key="item.id" :address="item" @reload="loadAddress"
        @edit="openEdit" />

    <ShippingAddressModal v-if="showModal" :address="editingAddress" @saved="reload" @close="closeModal" />
</template>

<script>
import UserService from "@/services/auth.service";

import ShippingAddressCard from "@/components/profile/ShippingAddressCard.vue";
import ShippingAddressModal from "@/components/profile/ShippingAddressModal.vue";

export default {
    components: {
        ShippingAddressCard,
        ShippingAddressModal,
    },

    data() {
        return {
            addresses: [],
            loading: false,
            showModal: false,
            editingAddress: null,
            selectedAddress: null
        };
    },

    mounted() {
        this.loadAddress();
    },

    methods: {
        async loadAddress() {
            this.loading = true;

            try {
                const res = await UserService.getShippingAddresses();

                if (res.data.errCode === 0) {
                    this.addresses = res.data.data;
                }
            } catch (error) {
                console.log(error);
            } finally {
                this.loading = false;
            }
        },

        openCreateModal() {
            this.editingAddress = null;

            this.showModal = true;
        },

        openEdit(address) {
            this.editingAddress = {
                ...address,
            };

            this.showModal = true;
        },

        closeModal() {
            this.showModal = false;
        },

        reload() {
            this.showModal = false;

            this.loadAddress();
        },
    },
};
</script>
