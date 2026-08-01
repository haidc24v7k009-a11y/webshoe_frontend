<template>
    <div class="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">
        <div class="card shadow-lg rounded-4 border-0" style="max-width: 900px; width: 100%;">
            <div class="row g-0">

                <div class="col-md-6">
                    <img src="/image/login.jpg" class="img-fluid h-100 rounded-start-4" style="object-fit: cover;">
                </div>

                <div class="col-md-6 d-flex flex-column p-5">
                    <h2 class="text-center mb-5">Đăng nhập</h2>
                    <Form @submit="login" :validation-schema="contactFormSchema" class="flex-grow-1">
                        <div class="form-group my-4">
                            <label for="username" class="form-label fw-bolder">Tên tài khoản</label>
                            <Field name="username" type="text"
                                class="form-control border-0 border-bottom rounded-0 shadow-none"
                                v-model="account.username" />
                            <ErrorMessage name="username" class="text-danger" />
                        </div>
                        <div class="form-group my-4">
                            <label for="password" class="form-label fw-bolder">Mật khẩu</label>
                            <Field name="password" type="password"
                                class="form-control border-0 border-bottom rounded-0 shadow-none"
                                v-model="account.password" />
                            <ErrorMessage name="password" class="text-danger" />
                        </div>

                        <div class="form-group d-grid">
                            <button type="submit" class="btn btn-dark btn-lg rouned-0 p-3 ">
                                <span class="fw-bolder">Đăng nhập</span>
                            </button>
                            <span class="text-end"> <a href="">quên mật khẩu?</a></span>
                            <!-- <button type="button" class="ml-2 btn btn-danger m-1" @click="Cancel">
                                Thoát
                            </button> -->
                        </div>
                    </Form>
                    <div class="text-center mt-auto">
                        Bạn chưa có tài khoản?
                        <router-link class="" to="/register">
                            <a href="">Đăng ký</a>
                        </router-link>
                    </div>
                </div>
            </div>

        </div>
    </div>
</template>
<script>

import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";
import AuthService from "@/services/auth.service";
export default {
    components: {
        Form,
        Field,
        ErrorMessage,
    },
    emits: ["submit:login"],

    data() {
        const contactFormSchema = yup.object().shape({
            username: yup
                .string()
                .required("Tên người dùng là bắt buộc")
                .max(100, "Tên người dùng tối đa 100 ký tự"),

            password: yup
                .string()
                .required("Mật khẩu là bắt buộc")
                .min(3, "Mật khẩu quá ngắn"),
        });

        return {
            account: {
                username: "",
                password: "",
            },

            contactFormSchema,
        };
    },
    methods: {
        submitContact() {
            this.$emit("submit:contact", this.account);
        },
        async login() {
            try {
                const response = await AuthService.login(
                    this.account
                );

                console.log("LOGIN RESPONSE:", response);

                const token = response.accessToken;

                localStorage.setItem("token", token);

                alert("Đăng nhập thành công");

                if (response.type == "user") {
                    this.$router.push({
                        name: "homepage",
                    });
                } else {
                    this.$router.push({
                        name: "admin",
                    });
                }

            } catch (error) {
                console.error(error);
                throw error; // Ném lỗi để có thể xử lý ở nơi khác nếu cần

                if (error.response) {
                    alert(error.response.data.message);
                } else {
                    alert("Lỗi kết nối server");
                }
            }
        },
        Cancel() {
            const reply = window.confirm('You have unsaved changes! Do you want to leave ? ')
            if (!reply) {
                // stay on the page if
                // user clicks 'Cancel'
                return false
            }
            else this.$router.push({ name: "contactbook" });
        }
    },
};
</script>
<!-- <style scoped>
/* @import "@/assets/form.css"; */
</style> -->