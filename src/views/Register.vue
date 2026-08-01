<template>
    <div class="register-page">

        <div class="register-card">

            <div class="row g-0">

                <!-- Left Image -->

                <div class="col-lg-5 d-none d-lg-block">

                    <img src="/image/register.jpg?url" class="left-image">

                </div>

                <!-- Right -->

                <div class="col-lg-7">

                    <div class="form-wrapper">

                        <h2 class="title">
                            Đăng ký
                        </h2>

                        <Form @submit="handleRegister">

                            <div class="row">

                                <!-- Full Name -->

                                <div class="col-md-6 mb-4">

                                    <label class="form-label">
                                        Họ và tên
                                    </label>

                                    <Field name="fullName" v-model="form.fullName" class="form-control" />

                                    <ErrorMessage name="fullName" class="text-danger small" />

                                </div>

                                <!-- Username -->

                                <div class="col-md-6 mb-4">

                                    <label class="form-label">
                                        Tên tài khoản
                                    </label>

                                    <Field name="username" v-model="form.username" class="form-control" />

                                    <ErrorMessage name="username" class="text-danger small" />

                                </div>

                                <!-- Email -->

                                <div class="col-md-6 mb-4">

                                    <label class="form-label">
                                        Email
                                    </label>

                                    <Field name="email" type="email" v-model="form.email" class="form-control" />

                                    <ErrorMessage name="email" class="text-danger small" />

                                </div>

                                <!-- Phone -->

                                <div class="col-md-6 mb-4">

                                    <label class="form-label">
                                        Số điện thoại
                                    </label>

                                    <Field name="phoneNumber" v-model="form.phoneNumber" class="form-control" />

                                </div>

                                <!-- Password -->

                                <div class="col-md-6 mb-4">

                                    <label class="form-label">
                                        Mật khẩu
                                    </label>

                                    <Field name="password" type="password" v-model="form.password"
                                        class="form-control" />

                                </div>

                                <!-- Confirm -->

                                <div class="col-md-6 mb-4">

                                    <label class="form-label">
                                        Xác nhận mật khẩu
                                    </label>

                                    <Field name="confirmPassword" type="password" v-model="form.confirmPassword"
                                        class="form-control" />

                                </div>

                                <!-- Gender -->

                                <div class="col-12 mb-4">

                                    <label class="form-label">
                                        Giới tính
                                    </label>

                                    <div>

                                        <label class="me-4">

                                            <input type="radio" value="1" v-model="form.gender">

                                            Nam

                                        </label>

                                        <label>

                                            <input type="radio" value="0" v-model="form.gender">

                                            Nữ

                                        </label>

                                    </div>

                                </div>

                            </div>

                            <button class="btn-register">

                                Đăng ký

                            </button>

                        </Form>

                        <div class="login-link">

                            Bạn đã có tài khoản?

                            <RouterLink to="/login">

                                Đăng nhập

                            </RouterLink>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>
</template>

<script setup>

import { reactive } from "vue"
import { Form, Field, ErrorMessage } from "vee-validate"
import { useRouter } from "vue-router";
import Swal from "sweetalert2";

import AuthService from "@/services/auth.service"

const router = useRouter();
const form = reactive({

    fullName: "",

    username: "",

    email: "",

    phoneNumber: "",

    password: "",

    confirmPassword: "",

    gender: "1"

})

const handleRegister = async () => {

    if (form.password !== form.confirmPassword) {

        alert("Password not match")

        return

    }

    try {

        const res = await AuthService.register(form)

        if (res.errCode === 0) {

            Swal.fire({
                icon: "success",
                title: "Register Successfully!",
                text: "Redirecting to login...",
                timer: 1500,
                showConfirmButton: false,
            });

            setTimeout(() => {
                router.push("/login");
            }, 1500);

        } else {

            Swal.fire({
                icon: "error",
                title: "Register Failed",
                text: res.message,
                confirmButtonColor: "#212529"
            });
            console.log(res)

        }


    }

    catch (e) {

        console.log(e)
        throw (e)

    }

}

</script>

<style scoped>
.register-page {

    min-height: 100vh;

    background: #f8f8f8;

    display: flex;

    justify-content: center;

    align-items: center;

}

.register-card {

    width: 1050px;

    background: white;

    border-radius: 20px;

    overflow: hidden;

    box-shadow: 0 15px 35px rgba(0, 0, 0, .12);

}

.left-image {

    width: 100%;

    height: 760px;

    object-fit: cover;

}

.form-wrapper {

    padding: 55px;

}

.title {

    text-align: center;

    font-size: 40px;

    font-weight: bold;

    margin-bottom: 45px;

}

.form-control {

    border: none;

    border-bottom: 1px solid #d9d9d9;

    border-radius: 0;

}

.form-control:focus {

    box-shadow: none;

    border-color: black;

}

.btn-register {

    width: 100%;

    height: 52px;

    border: none;

    background: #23272b;

    color: white;

    border-radius: 8px;

    font-weight: bold;

    margin-top: 15px;

}

.login-link {

    text-align: center;

    margin-top: 25px;

}
</style>