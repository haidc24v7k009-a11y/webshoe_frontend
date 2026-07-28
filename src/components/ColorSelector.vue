<template>
    <div class="mb-4">

        <h6 class="fw-bold mb-3">
            Color
        </h6>

        <div class="d-flex flex-wrap gap-2">

            <button v-for="color in colors" :key="color.id" class="btn" :class="[
                modelValue === color.id
                    ? 'btn-dark'
                    : 'btn-outline-dark'
            ]" @click="$emit('update:modelValue', color.id)">
                {{ color.colorName }}
            </button>

        </div>

    </div>
</template>

<script>
export default {
    props: {
        colors: {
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
    min-width: 90px;
    transition: .25s;
}
</style>