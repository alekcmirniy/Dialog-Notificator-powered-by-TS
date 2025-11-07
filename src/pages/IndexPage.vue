<template>
  <q-page class="row items-center justify-evenly">
    <q-btn @click="firstexperiment" color="pink" label="Нотификация 1"></q-btn>
    <q-btn color="green" label="Нотификация 2"></q-btn>
    <q-btn color="black" label="Нотификация 3"></q-btn>
  </q-page>
</template>

<script setup lang="ts">
import ExampleDialog from 'src/components/ExampleDialog.vue';
import { useDialogStore } from 'src/composables/useDialogStore';
import { onMounted } from 'vue';

const { openDialog } = useDialogStore();

const firstexperiment = () => openDialog('ExampleDialog', { header: 'Greetings!', text: 'Malrine' });
const secondexperiment = () => openDialog('ExampleDialog', { header: 'timeout example header', text: 'timeout example text' });
onMounted(() => setTimeout(() => { secondexperiment(); console.log('second dialog opened') }, 5000));
</script>