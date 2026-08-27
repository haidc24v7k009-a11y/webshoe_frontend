<template>
    <div class="text-center p-4">

        <div class="avatar-wrapper">

            <img :src="previewAvatar || user.avatar || defaultAvatar" class="avatar">

            <label for="avatar" class="camera">
                <i class="fa-solid fa-camera"></i>
            </label>

            <input id="avatar" type="file" hidden accept="image/*" @change="selectAvatar">

        </div>

        <h5 class="mt-3 fw-bold">
            {{ user.fullName }}
        </h5>

        <p class="text-secondary">
            {{ user.email }}
        </p>

        <button class="btn btn-outline-dark mt-3" @click="uploadAvatar" :disabled="!selectedFile">
            Lưu ảnh đại diện
        </button>

    </div>

    <div class="list-group list-group-flush">

        <button class="list-group-item list-group-item-action" @click="$emit('change-tab', 'profile')"
            :class="{ active: currentTab === 'profile' }">

            <i class="bi bi-person-fill"></i> Hồ sơ cá nhân

        </button>
        <button class="list-group-item list-group-item-action" @click="$emit('change-tab', 'address')"
            :class="{ active: currentTab === 'address' }">

            <i class="bi bi-signpost-2-fill"></i> Địa chỉ giao hàng

        </button>

        <button class="list-group-item list-group-item-action" @click="$emit('change-tab', 'orders')" :class="{
            active:
                currentTab === 'orders' ||
                currentTab === 'order-detail'
        }">
            <i class="bi bi-box-seam-fill"></i> Đơn hàng
        </button>

        <!-- <button class="list-group-item list-group-item-action">
            Wishlist
        </button>

        <button class="list-group-item list-group-item-action">
            Address
        </button>

        <button class="list-group-item list-group-item-action">
            Security
        </button> -->

        <button class="list-group-item list-group-item-action text-danger">
            <i class="bi bi-box-arrow-left"></i> Đăng xuất
        </button>

    </div>

</template>

<script>
import UserService from "@/services/auth.service";
import Swal from "sweetalert2";
export default {

    props: {

        user: {
            type: Object,
            required: true
        },
        currentTab: String

    },

    data() {

        return {

            defaultAvatar: "/image/avatars/default-avatar.jpg?url",

            previewAvatar: "",

            selectedFile: null

        };

    },

    methods: {

        selectAvatar(event) {

            const file = event.target.files[0];

            if (!file) return;

            this.selectedFile = file;

            this.previewAvatar = URL.createObjectURL(file);

        },

        async uploadAvatar() {

            if (!this.selectedFile) {

                alert("Please select an image.");

                return;

            }

            const formData = new FormData();

            formData.append("avatar", this.selectedFile);

            try {

                const res = await UserService.updateAvatar(formData);

                if (res.data.errCode === 0) {

                    this.previewAvatar = "";

                    this.selectedFile = null;

                    this.$emit("reload-user");

                    Swal.fire({
                        icon: "success",
                        title: " Cập nhật ảnh đại diện thành công!",
                        timer: 1500,
                        showConfirmButton: false,
                    });

                    setTimeout(() => {
                    }, 1500);

                } else {

                    Swal.fire({
                        icon: "error",
                        title: "Failed",
                        text: res.data.message,
                        confirmButtonColor: "#212529"
                    });

                }

            } catch (e) {

                console.log(e);

                alert("Upload failed.");

            }

        }

    }

};
</script>

<style scoped>
.avatar-wrapper {
    width: 130px;
    height: 130px;
    margin: auto;
    position: relative;
}

.avatar {
    width: 130px;
    height: 130px;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid #f2f2f2;
}

.camera {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #222;
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
}

.camera:hover {
    background: #444;
}

.list-group-item.active {

    background: #111;

    border-color: #111;

}

.list-group-item {

    transition: .2s;

}

.list-group-item:hover {

    padding-left: 24px;

}
</style>