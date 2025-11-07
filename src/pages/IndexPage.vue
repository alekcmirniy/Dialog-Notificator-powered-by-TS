<template>
  <q-page class="row items-center justify-evenly">
    <q-btn @click="firstexperiment" color="pink" label="Нотификация 1"></q-btn>
  </q-page>
</template>

<script setup lang="ts">
import { useDialogStore } from 'src/composables/useDialogStore';
import { onMounted } from 'vue';

const { openDialog, closeLastDialog } = useDialogStore();

const firstexperiment = () => openDialog('ExampleDialog', { header: '"Default dialog"' });
const secondexperiment = () => openDialog('ExampleDialog', { header: 'Timeout example header', text: 'Timeout example text' });
onMounted(() => setTimeout(() => {
  closeLastDialog();
  secondexperiment();

  console.log('second dialog opened')
}, 5000));

</script>