<template>
    <div class="cart-item">
        <div class="row align-items-center">
            <div class="col-lg-2 col-md-3 text-center">
                <img :src="image" class="product-image" />
            </div>

            <div class="col-lg-5 col-md-9 mt-3 mt-md-0">
                <h5 class="fw-bold mb-2">
                    {{ item.ProductVariant.Product.name }}
                </h5>

                <div class="text-secondary mb-2">
                    {{ item.ProductVariant.Color.colorName }}

                    / Size {{ item.ProductVariant.Size.sizeNumber }}
                </div>

                <small class="text-success">
                    <i class="fa-solid fa-circle-check me-1"></i>

                    Kho ({{ item.ProductVariant.stock }})
                </small>
            </div>

            <div class="col-lg-3 mt-4 mt-lg-0">
                <div class="small text-secondary mb-2">Giá gốc</div>

                <div class="fw-bold fs-5 mb-3">${{ unitPrice }}</div>

                <div class="quantity">
                    <button @click="decrease">
                        -
                    </button>

                    <span>
                        {{ item.quantity }}
                    </span>

                    <button @click="increase">
                        +
                    </button>
                </div>
            </div>

            <div class="col-lg-2 text-lg-end mt-4 mt-lg-0">
                <div class="small text-secondary">Tổng tiền</div>

                <div class="price mb-4">${{ totalPrice }}</div>

                <button class="btn btn-light delete-btn" @click="removeItem">
                    <i class="bi bi-trash3-fill"></i>
                </button>
            </div>
        </div>
    </div>
</template>

<script>
import Swal from "sweetalert2";
import UserService from "@/services/auth.service";

export default {
    props: {
        item: {
            type: Object,

            required: true,
        },
    },

    computed: {
        image() {
            const images = this.item.ProductVariant.Product.ProductImages;

            if (images && images.length > 0) {
                return images[0].image_path;
            }

            return "/image/no-image.png";
        },

        unitPrice() {
            return Number(this.item.ProductVariant.Product.price).toLocaleString();
        },

        totalPrice() {
            return Number(
                this.item.ProductVariant.Product.price * this.item.quantity,
            ).toLocaleString();
        },
    },

    methods: {
        async increase() {
            const res = await UserService.updateCart(
                this.item.id,

                {
                    quantity: this.item.quantity + 1,
                },
            );

            if (res.data.errCode === 0) {
                this.$emit("reload");
            } else {
                Swal.fire({
                    icon: "warning",

                    title: res.data.message,
                });
            }
        },

        async decrease() {
            const qty = this.item.quantity - 1;

            if (qty <= 0) {
                this.removeItem();

                return;
            }

            const res = await UserService.updateCart(
                this.item.id,

                {
                    quantity: qty,
                },
            );

            if (res.data.errCode === 0) {
                this.$emit("reload");
            }
        },

        async removeItem() {
            const result = await Swal.fire({
                title: "Remove product?",

                text: "This product will be removed from your cart.",

                icon: "warning",

                showCancelButton: true,

                confirmButtonText: "Remove",

                cancelButtonText: "Cancel",

                confirmButtonColor: "#212529",
            });

            if (!result.isConfirmed) {

                return;
            }

            const res = await UserService.deleteCart(this.item.id);

            if (res.data.errCode === 0) {
                window.dispatchEvent(
                    new Event("cart-updated")
                );
                Swal.fire({
                    icon: "success",

                    title: "Removed",

                    timer: 1200,

                    showConfirmButton: false,
                });

                this.$emit("reload");
            }
        },
    },
};
</script>

<style scoped>
.cart-item {
    background: white;

    border-radius: 20px;

    padding: 28px;

    margin-bottom: 24px;

    border: 1px solid #ececec;

    transition: 0.25s;
}

.cart-item:hover {
    transform: translateY(-3px);

    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);
}

.product-image {
    width: 120px;

    height: 120px;

    object-fit: cover;

    border-radius: 14px;

    background: #f5f5f5;
}

.quantity {
    display: flex;

    width: fit-content;

    border: 1px solid #ddd;

    border-radius: 999px;

    overflow: hidden;
}

.quantity button {
    width: 40px;

    height: 40px;

    border: none;

    background: white;

    transition: 0.2s;
}

.quantity button:hover {
    background: #212529;

    color: white;
}

.quantity span {
    width: 45px;

    display: flex;

    justify-content: center;

    align-items: center;

    font-weight: 600;
}

.price {
    font-size: 24px;

    color: #dc3545;

    font-weight: bold;
}

.delete-btn {
    width: 44px;

    height: 44px;

    border-radius: 50%;

    border: 1px solid #ddd;
}

.delete-btn:hover {
    background: #dc3545;

    color: white;
}

.text-success {
    font-weight: 500;
}
</style>
