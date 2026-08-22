<template>

    <div class="empty-cart">

        <div class="icon">

            <i class="bi bi-cart3"></i>

        </div>

        <h2 class="fw-bold mt-4">

            Your cart is empty

        </h2>

        <p class="text-secondary mt-3 mb-4">

            Looks like you haven't added any products yet.

        </p>

        <RouterLink to="/" class="btn btn-dark px-5 py-3">

            Continue Shopping

        </RouterLink>

    </div>

</template>

<script>

export default {

    name: "EmptyCart"

}

</script>

<style scoped>
.empty-cart {

    background: white;

    border-radius: 20px;

    padding: 80px 20px;

    text-align: center;

    border: 1px solid #ececec;

}

.icon {

    width: 120px;

    height: 120px;

    margin: auto;

    border-radius: 50%;

    background: #f8f9fa;

    display: flex;

    justify-content: center;

    align-items: center;

}

.icon i {

    font-size: 50px;

    color: #212529;

}

.btn {

    border-radius: 12px;

    font-weight: 600;

}
</style>