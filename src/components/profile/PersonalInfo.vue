<template>
    <div class="p-5">

        <h3 class="fw-bold mb-4">
            Personal Information
        </h3>

        <div v-if="loading" class="text-center py-5">
            <div class="spinner-border text-dark"></div>
        </div>

        <div v-else>

            <div class="row">

                <div class="col-md-6 mb-3">
                    <label class="form-label">Họ và tên</label>
                    <input type="text" class="form-control" v-model="user.fullName">
                </div>

                <div class="col-md-6 mb-3">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-control" v-model="user.email">
                </div>

                <div class="col-md-6 mb-3">
                    <label class="form-label">Số điện thoại</label>
                    <input type="text" class="form-control" v-model="user.phoneNumber">
                </div>

                <div class="col-md-6 mb-3">
                    <label class="form-label">Ngày sinh</label>
                    <input type="date" class="form-control" v-model="user.birthday">
                </div>

                <div class="col-12 mb-4">
                    <label class="form-label">Địa chỉ</label>
                    <input type="text" class="form-control" v-model="user.address">
                </div>

            </div>

            <button class="btn btn-dark px-5" @click="save" :disabled="saving">
                {{ saving ? "Saving..." : "Save Changes" }}
            </button>

        </div>

    </div>
</template>

<script>
export default {

    props: {

        user: {
            type: Object,
            required: true
        }

    }

}
</script>