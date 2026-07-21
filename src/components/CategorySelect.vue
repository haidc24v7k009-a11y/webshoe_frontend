<script>
export default {
    props: {
        category: {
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
        <label class="form-label">Loại</label>

        <select class="form-select" :value="modelValue" @change="$emit('update:modelValue', $event.target.value)">
            <option value="">Chọn loại</option>

            <option v-for="item in category" :key="item.id" :value="item.id">
                {{ item.categoryName }}
            </option>
        </select>
    </div>
</template>