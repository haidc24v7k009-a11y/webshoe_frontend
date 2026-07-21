<script>
export default {
    props: {
        brand: {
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
        <label class="form-label">Nhãn hàng</label>

        <select class="form-select" :value="modelValue" @change="$emit('update:modelValue', $event.target.value)">
            <option value="">Chọn nhãn hàng</option>

            <option v-for="item in brand" :key="item.id" :value="item.id">
                {{ item.brandName }}
            </option>
        </select>
    </div>
</template>