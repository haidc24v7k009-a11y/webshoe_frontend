<template>

    <div>

        <div v-for="img in images" :key="img.image_path" class="thumb"
            @click="$emit('update:modelValue', img.image_path)">

            <img :src="img.image_path" class="img-fluid">

        </div>

    </div>

</template>

<script>

export default {

    props: {

        images: Array,

        modelValue: String

    },

    emits: ["update:modelValue"]

}

</script>
<style>
.image-box {

    height: 650px;

    display: flex;

    justify-content: center;

    align-items: center;

    background: #f7f7f7;

    border-radius: 20px;

}

.image-box img {

    max-height: 580px;

    object-fit: contain;

    transition: .4s;

}

.thumb {

    height: 90px;

    margin-bottom: 12px;

    border: 1px solid #ddd;

    padding: 5px;

    cursor: pointer;

    border-radius: 10px;

}

.thumb img {

    height: 100%;

    width: 100%;

    object-fit: contain;

}

.size-btn {

    margin-right: 8px;

    margin-bottom: 8px;

}

.color-btn {

    margin-right: 10px;

    margin-bottom: 10px;

}


.thumb {

    width: 80px;

    height: 80px;

    margin-bottom: 12px;

    border: 1px solid #ddd;

    border-radius: 8px;

    overflow: hidden;

    cursor: pointer;

    transition: .2s;

}

.thumb img {

    width: 100%;

    height: 100%;

    object-fit: cover;

}

.thumb:hover {

    border-color: #111;

}

.thumb.active {

    border: 2px solid #111;

}
</style>