<template>
    <div class="container">
        <h1 class="header-text">{{ header }}</h1>
        <p class="dialog-text">{{ text }}</p>
    </div>
</template>

<script lang="ts" setup>

defineProps<{
    header?: string,
    text: string
}>();

</script>

<style lang="scss" scoped>
.container {
    width: 600px;
    height: fit-content;
    border: solid 2px gray;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-size: 20px;
}
</style>