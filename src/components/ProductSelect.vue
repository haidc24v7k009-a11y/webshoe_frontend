<script>
import FormCreateProduct from "@/components/FormCreateProduct.vue";
export default {
    components: {
        FormCreateProduct
    },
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

        <div class="input-group">
            <select class="form-select" :value="modelValue" @change="$emit('update:modelValue', $event.target.value)">
                <option value="">Chọn sản phẩm</option>

                <option v-for="item in product" :key="item.id" :value="item.id">
                    {{ item.productName }}
                </option>
            </select>

            <button class="btn btn-outline-primary" type="button" data-bs-toggle="modal" data-bs-target="#exampleModal">
                <i class="bi bi-pencil-square"></i> New
            </button>
        </div>
    </div>


    <!-- Modal -->
    <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-xl">
            <div class="modal-content">
                <div class="modal-header">
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <FormCreateProduct />
                </div>
            </div>
        </div>
    </div>
</template>
