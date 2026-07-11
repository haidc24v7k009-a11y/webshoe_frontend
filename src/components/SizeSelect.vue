<script>
export default {
    props: {
        size: {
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
        <label class="form-label">Kích cỡ</label>

        <select class="form-select" :value="modelValue" @change="$emit('update:modelValue', $event.target.value)">
            <option value="">Chọn kích cỡ</option>

            <option v-for="item in size" :key="item.id" :value="item.id">
                {{ item.sizeNumber }}
            </option>
        </select>
    </div>
</template>