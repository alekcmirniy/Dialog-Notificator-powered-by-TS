<template>
    <q-dialog :model-value="isDialogVisible" persistent>
        <template #default>
            <q-card>
                <q-card-actions>
                    <q-btn label="Подтвердить" @click="handleConfirm" />
                    <q-btn label="Отмена" @click="handleCancel" />
                </q-card-actions>
            </q-card>
        </template>
    </q-dialog>
</template>

<script lang="ts" setup generic="T extends ShowParams">

import { reactive, ref, UnwrapRef } from "vue";
import { useQuasar } from 'quasar';
import type { ShowParams } from "src/types/types";

const isDialogVisible = ref<boolean | null>(null);

const DialogParams = reactive<{ header: string, text: string, beforeShow?: T, afterShow?: T }>({
    header: "",
    text: "",
});

const useGenerateNotify = (header: string, text: string, beforeShow?: T, afterShow?: T) => {

    DialogParams.header = header;
    DialogParams.text = text;
    DialogParams.beforeShow = beforeShow as UnwrapRef<T>;
    DialogParams.afterShow = afterShow as UnwrapRef<T>;

    const showDialog = () => {
        beforeShow?.callBeforeShow?.();
        showFn(beforeShow?.additionalInShowParams);
        afterShow?.callAfterShow?.();
    }
    const closeDialog = () => {
        closeActiveDialog();
    }
    return { showDialog, closeDialog }
}

const showFn = (additionalShowParams?: {}) => {
    if (additionalShowParams) console.log("В show переданы additional параметры: ", additionalShowParams);
    isDialogVisible.value = true
};

const closeActiveDialog = () => isDialogVisible.value = false;

const handleConfirm = () => {
    console.log("Подтверждено");
    closeActiveDialog();
}

const handleCancel = () => {
    console.log("Отмена операции");
    closeActiveDialog();
}


// const props = defineProps<{
//     component: ItemType
//     handlers?: {
//         beforeShow?: T,
//         afterShow?: T,

//         beforeCancel?: () => any,
//         afterCancel?: () => any,

//         onError?: (e: any) => any
//     }
// }>();


// нейминг - диалог нотификатор
// пропсы могут иметь контекст - если будут какие то параметры у before, after - 
// функция show - основной вызов. какие действия будут в show - определяется в beforeShow. если есть параметры вызова (объект) before - действия в соответствии с ними
//в функцию show 

// defineExpose();

// в функцию show попадают параметрами необходимые переменные и функции для работы внутри диалога
//before и after функции - не стрелочные, а дженерики - требуют набор аргументов, вызываются для конкретного диалога.
//главное - вызвать диалог вне зависимости от того, где он находится (иммутабельный)

//один экземпляр компонента диалога на всё приложение. при необходимости он лишь меняет данные в полях единственного диалога

//пока нет реализатора - показать переданные параметры

// const componentHandlers = reactive<{ onOk: () => any, onCancel: () => any, onError: (e: any) => any }>({
//     onOk: () => {
//         if (props.handlers?.beforeOk) props.handlers.beforeOk();
//         console.log("Выполнение функции");
//         deleteComponent(component);
//         if (props.handlers?.afterOk) props.handlers.afterOk();
//         closeDialog();
//     },
//     onCancel: () => {
//         if (props.handlers?.beforeCancel) props.handlers.beforeCancel();
//         console.log("Отмена операции");
//         if (props.handlers?.afterCancel) props.handlers.afterCancel();
//         closeDialog();
//     },
//     onError: (e: any) => {
//         if (props.handlers?.onError)
//             props.handlers.onError(e);
//         else
//             console.error("Ошибка: ", e.message);
//         closeDialog();
//     }
// })

// const checkHasOk = () => ('onOk' in props.confirms);
// const componentMethods = {};

// const setCurentConfirm = (confirmName: string) => {
//     currentConfirm.value = props.confirms[confirmName]
// }

// const showHandler = () => {
//     if (currentConfirm.value.preShow) currentConfirm.value.preShow()
//     dialogComponent.value?.show()
// }

// const component = props.component;

// const $q = useQuasar();

// const askToDelete = () => showDialog();

// const a = () => {
//     $q.dialog({
//         message: "Вы действительно хотите удалить элемент?",
//         cancel: true,
//         persistent: true,

//     }).onOk(() => {
//         try {
//             deleteComponent(component);
//         }
//         catch (e: any) {
//             console.error(e.message);
//         }
//     }).onCancel(() => {
//         console.log('Операция удаления отменена');
//     });
// }

// const deleteComponent = (component: ItemType) => {
//     if (!component.parentFolder) throw new Error("YOU CANNOT REMOVE ROOT FOLDER");
//     const parent = component.parentFolder;
//     parent.children.splice(parent.children.indexOf(component), 1);

//     component.parentFolder = null;
//     component.name = '';
//     if ('children' in component) {
//         component.children.forEach((child) => child.parentFolder = null);
//         component.children.length = 0;
//     }
// }

</script>

<style lang="scss" scoped></style>