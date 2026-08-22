<template>
    <div class="modal fade show d-block" tabindex="-1" style="background: rgba(0, 0, 0, 0.5)">
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">
                        {{ isEdit ? "Chỉnh sửa địa chỉ giao hàng" : "Thêm địa chỉ giao hàng" }}
                    </h5>

                    <button class="btn-close" @click="$emit('close')"></button>
                </div>

                <div class="modal-body">
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label class="form-label"> Tên người nhận </label>

                            <input type="text" class="form-control" v-model="form.name_receiver" />
                        </div>

                        <div class="col-md-6 mb-3">
                            <label class="form-label"> Số điện thoại </label>

                            <input type="text" class="form-control" v-model="form.phone_number" />
                        </div>

                        <div class="col-md-4 mb-3">
                            <label class="form-label"> Tỉnh/Thành phố </label>

                            <select class="form-select" v-model="form.province_code" @change="changeProvince">
                                <option value="">Chọn Tỉnh/Thành phố</option>

                                <option v-for="province in provinces" :key="province.ProvinceID"
                                    :value="province.ProvinceID">
                                    {{ province.ProvinceName }}
                                </option>
                            </select>
                        </div>

                        <div class="col-md-4 mb-3">
                            <label class="form-label"> Quận/Huyện </label>

                            <select :disabled="!form.province_code" class="form-select" v-model="form.district_code"
                                @change="changeDistrict">
                                <option value="">Chọn Quận/Huyện</option>

                                <option v-for="district in districts" :key="district.DistrictID"
                                    :value="district.DistrictID">
                                    {{ district.DistrictName }}
                                </option>
                            </select>
                        </div>

                        <div class="col-md-4 mb-3">
                            <label class="form-label"> Phường/Xã </label>

                            <select :disabled="!form.district_code" class="form-select" v-model="form.ward_code"
                                @change="changeWard">
                                <option value="">Chọn Phường/Xã</option>

                                <option v-for="ward in wards" :key="ward.WardCode" :value="ward.WardCode">
                                    {{ ward.WardName }}
                                </option>
                            </select>
                        </div>

                        <div class="col-12 mb-3">
                            <label class="form-label"> Chi tiết địa chỉ </label>

                            <textarea rows="3" class="form-control" v-model="form.address_detail"
                                placeholder="Số nhà, đường..."></textarea>
                        </div>

                        <div class="col-12">
                            <div class="form-check">
                                <input id="defaultAddress" type="checkbox" class="form-check-input"
                                    v-model="form.default_address" />

                                <label for="defaultAddress" class="form-check-label">
                                    Đặt làm địa chỉ mặc định
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="modal-footer">
                    <button class="btn btn-secondary" @click="$emit('close')">
                        Hủy
                    </button>

                    <button class="btn btn-dark" :disabled="saving" @click="save">
                        <span v-if="saving" class="spinner-border spinner-border-sm me-2"></span>

                        Lưu
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import UserService from "@/services/auth.service";
import Swal from "sweetalert2";

export default {
    props: {
        address: Object,
    },

    data() {
        return {
            form: {
                name_receiver: "",

                phone_number: "",

                province: "",
                province_code: "",

                district: "",
                district_code: "",

                ward: "",
                ward_code: "",

                address_detail: "",

                default_address: false,
            },

            provinces: [],

            districts: [],

            wards: [],

            saving: false,
        };
    },

    computed: {
        isEdit() {
            return !!this.address;
        },
    },

    async mounted() {
        if (this.address) {
            this.form = {
                ...this.address,
            };
        }

        await this.loadProvince();
    },

    methods: {
        validateForm() {
            if (!this.form.name_receiver) {
                Swal.fire({
                    icon: "warning",
                    title: "Receiver name is required.",
                });

                return false;
            }

            if (!this.form.phone_number) {
                Swal.fire({
                    icon: "warning",
                    title: "Phone number is required.",
                });

                return false;
            }

            if (!this.form.province_code) {
                Swal.fire({
                    icon: "warning",
                    title: "Please select a province.",
                });

                return false;
            }

            if (!this.form.district_code) {
                Swal.fire({
                    icon: "warning",
                    title: "Please select a district.",
                });

                return false;
            }

            if (!this.form.ward_code) {
                Swal.fire({
                    icon: "warning",
                    title: "Please select a ward.",
                });

                return false;
            }

            if (!this.form.address_detail) {
                Swal.fire({
                    icon: "warning",
                    title: "Address detail is required.",
                });

                return false;
            }
            const phoneRegex = /^(0|\+84)[3|5|7|8|9][0-9]{8}$/;
            if (!phoneRegex.test(this.form.phone_number)) {
                Swal.fire({
                    icon: "warning",
                    title: "Invalid phone number.",
                });

                return false;
            }

            return true;
        },
        async loadProvince() {
            try {
                const res = await UserService.getProvinces();

                if (res.data.errCode === 0) {
                    this.provinces = res.data.data;

                    // Nếu đang Edit thì load District
                    if (this.address) {
                        await this.loadDistrict();
                    }
                }
            } catch (error) {
                console.log(error);

                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "Cannot load provinces.",
                });
            }
        },

        async loadDistrict() {
            if (!this.form.province_code) return;

            try {
                const res = await UserService.getDistricts(
                    Number(this.form.province_code),
                );

                if (res.data.errCode === 0) {
                    this.districts = res.data.data;

                    if (this.address) {
                        await this.loadWard();
                    }
                }
            } catch (error) {
                console.log(error);
            }
        },

        async loadWard() {
            if (!this.form.district_code) return;

            try {
                const res = await UserService.getWards(Number(this.form.district_code));

                if (res.data.errCode === 0) {
                    this.wards = res.data.data;
                }
            } catch (error) {
                console.log(error);
            }
        },

        async changeProvince() {
            const province = this.provinces.find(
                (item) => item.ProvinceID == this.form.province_code,
            );

            this.form.province = province.ProvinceName;

            this.form.district = "";
            this.form.district_code = "";

            this.form.ward = "";
            this.form.ward_code = "";

            this.wards = [];

            await this.loadDistrict();
        },
        async changeDistrict() {
            const district = this.districts.find(
                (item) => item.DistrictID == this.form.district_code,
            );

            this.form.district = district.DistrictName;

            this.form.ward = "";
            this.form.ward_code = "";

            await this.loadWard();
        },
        changeWard() {
            const ward = this.wards.find(
                (item) => item.WardCode == this.form.ward_code,
            );

            this.form.ward = ward.WardName;
        },
        async save() {
            if (!this.validateForm()) return;

            this.saving = true;

            try {
                let res;

                if (this.isEdit) {
                    res = await UserService.updateShippingAddress(
                        this.address.id,

                        this.form,
                    );
                } else {
                    res = await UserService.createShippingAddress(this.form);
                }

                if (res.data.errCode === 0) {
                    await Swal.fire({
                        icon: "success",

                        title: "Success",

                        text: this.isEdit
                            ? "Shipping address updated successfully."
                            : "Shipping address created successfully.",

                        timer: 1500,

                        showConfirmButton: false,
                    });

                    this.$emit("saved");
                } else {
                    Swal.fire({
                        icon: "error",

                        title: "Error",

                        text: res.data.message,
                    });
                }
            } catch (error) {
                console.log(error);

                Swal.fire({
                    icon: "error",

                    title: "Error",

                    text: error.response?.data?.message || "Something went wrong.",
                });
            } finally {
                this.saving = false;
            }
        },
    },
};
</script>
