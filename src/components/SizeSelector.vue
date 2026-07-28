<template>

    <div class="mb-4">

        <h6 class="fw-bold mb-3">
            Size
        </h6>

        <div class="d-flex flex-wrap gap-2">

            <button v-for="size in sizes" :key="size.id" :disabled="size.disabled" class="btn" :class="[
                modelValue === size.id
                    ? 'btn-dark'
                    : 'btn-outline-secondary'
            ]" @click="$emit('update:modelValue', size.id)">
                {{ size.sizeNumber }}
            </button>

        </div>

    </div>

</template>

<script>
export default {

    props: {

        sizes: {
            type: Array,
            default: () => []
        },

        modelValue: {
            type: [String, Number],
            default: null
        }

    },

    emits: ["update:modelValue"]

}
</script>

<style scoped>
button {
    width: 60px;
    transition: .25s;
}
</style>