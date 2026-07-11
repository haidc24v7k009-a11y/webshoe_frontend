<script>
export default {
    props: {
        supplier: {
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
        <label class="form-label">Nhà cung cấp</label>

        <select class="form-select" :value="modelValue" @change="$emit('update:modelValue', $event.target.value)">
            <option value="">Chọn nhà cung cấp</option>

            <option v-for="item in supplier" :key="item.id" :value="item.id">
                {{ item.supplierName }}
            </option>
        </select>
    </div>
</template>