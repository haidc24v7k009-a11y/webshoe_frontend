<script>
export default {
    props: {
        color: {
            type: Array,
            default: () => []
        },
        modelValue: {
            type: [String, Number],
            default: ""
        }
    },

    emits: ["update:modelValue"]
}
</script>

<template>
    <div>
        <label class="form-label">Màu sắc</label>

        <select class="form-select" :value="modelValue" @change="$emit('update:modelValue', $event.target.value)">
            <option value="">Chọn màu sắc</option>

            <option v-for="item in color" :key="item.id" :value="item.id">
                {{ item.colorName }}
            </option>
        </select>
    </div>
</template>