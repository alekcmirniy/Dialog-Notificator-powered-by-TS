<template>
    <Teleport to="html">
        <Dialog class="dialog" v-if="topDialog" :key="topDialog.id" :z-index="1000" @close="closeLastDialog">
            <component :is="topDialog.component" v-bind="topDialog.props" />
        </Dialog>
    </Teleport>
</template>

<script lang="ts" setup>
import { useDialogStore } from 'src/composables/useDialogStore';
import Dialog from './Dialog.vue';
import { computed } from 'vue';
import ExampleDialog from './ExampleDialog.vue';

const { dialogs, closeLastDialog } = useDialogStore();

const topDialog = computed(() => (dialogs.value.length > 0 ? dialogs.value[dialogs.value.length - 1] : null));

</script>

<style lang="css" scoped>
.dialog {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}
</style>