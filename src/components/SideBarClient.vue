<template>
    <div>

        <h1 class="display-5 fw-bold mb-4">
            SHOES
        </h1>

        <ul class="list-unstyled">

            <li v-for="item in categories" :key="item" class="mb-2">

                <a href="#" class="text-dark text-decoration-none">
                    {{ item }}
                </a>

            </li>

        </ul>

    </div>
</template>

<script setup>

const categories = [
    "Lifestyle",
    "Running",
    "Basketball",
    "Football",
    "Training",
    "Sneakers"
]

</script>