<template>
    <div class="address-card">
        <div class="d-flex">
            <div class="me-4 d-flex align-items-center">
                <input class="form-check-input radio-default" type="radio" :checked="address.default_address"
                    @change="setDefault" />
            </div>

            <div class="flex-grow-1">
                <div class="d-flex align-items-center mb-3">
                    <h5 class="fw-bold mb-0">
                        {{ address.name_receiver }}
                    </h5>

                    <span v-if="address.default_address" class="badge bg-dark ms-3 px-3 py-2 rounded-pill">
                        Mặc định
                    </span>
                </div>

                <div class="text-secondary mb-2">
                    <i class="bi bi-telephone-fill"></i>

                    {{ address.phone_number }}
                </div>

                <div class="text-secondary">
                    <i class="bi bi-house-door-fill"></i>

                    {{ address.address_detail }}, {{ address.ward }},
                    {{ address.district }},
                    {{ address.province }}
                </div>
            </div>

            <div class="text-end">
                <button class="btn btn-outline-dark me-2" @click="$emit('edit', address)">
                    <i class="bi bi-pen-fill"></i>

                    Chỉnh sửa
                </button>

                <button class="btn btn-outline-danger" @click="deleteAddress">
                    <i class="bi bi-trash3-fill"></i>

                    Xóa
                </button>
            </div>
        </div>
    </div>
</template>
<script>
import UserService from "@/services/auth.service";

export default {
    props: {
        address: {
            type: Object,

            required: true,
        },
    },

    methods: {
        async setDefault() {
            if (this.address.default_address) return;

            try {
                const res = await UserService.setDefaultShippingAddress(
                    this.address.id,
                );

                if (res.data.errCode === 0) {
                    this.$emit("reload");
                }
            } catch (error) {
                console.log(error);

                alert("Cannot update default address.");
            }
        },

        async deleteAddress() {
            const confirmDelete = confirm(
                "Are you sure you want to delete this address?",
            );

            if (!confirmDelete) return;

            try {
                const res = await UserService.deleteShippingAddress(this.address.id);

                if (res.data.errCode === 0) {
                    this.$emit("reload");
                }
            } catch (error) {
                console.log(error);

                alert("Delete failed.");
            }
        },
    },
};
</script>
<style scoped>
.card {
    border-radius: 14px;
}

.badge {
    font-size: 12px;

    padding: 6px 10px;
}

.form-check-input {
    width: 20px;

    height: 20px;

    cursor: pointer;
}

.btn {
    min-width: 90px;
}

.address-card {
    border: 1px solid #ececec;

    border-radius: 18px;

    padding: 26px;

    transition: 0.25s;

    background: white;

    margin-bottom: 20px;
}

.address-card:hover {
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.08);

    transform: translateY(-3px);
}

.radio-default {
    width: 22px;

    height: 22px;

    cursor: pointer;
}

.badge {
    font-size: 0.78rem;

    font-weight: 600;
}

.btn {
    min-width: 110px;
}

.text-secondary {
    font-size: 15px;

    line-height: 28px;
}
</style>
