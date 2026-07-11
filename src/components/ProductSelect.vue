<script>
export default {
    props: {
        product: {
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
        <label class="form-label">Sản phẩm</label>

        <select class="form-select" :value="modelValue" @change="$emit('update:modelValue', $event.target.value)">
            <option value="">Chọn sản phẩm</option>

            <option v-for="item in product" :key="item.id" :value="item.id">
                {{ item.productName }}
            </option>
        </select>
    </div>
</template>