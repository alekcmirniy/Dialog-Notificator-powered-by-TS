import { ComponentInstance, ExtractPropTypes, markRaw, reactive, readonly, toRefs } from "vue"
import allowedDialogComponents from "src/utils/allowedDialogComponents";
interface Dialog <T extends keyof typeof allowedDialogComponents = keyof typeof allowedDialogComponents>{
    id: number,
    component:  (typeof allowedDialogComponents)[keyof typeof allowedDialogComponents]
    props?: ExtractPropTypes<(typeof allowedDialogComponents)[T]>
}

const state = reactive({
    dialogs: [] as Dialog[]
})

let id = 0;

export const useDialogStore = () => {
    const { dialogs } = toRefs(state);

    const openDialog = <T extends keyof typeof allowedDialogComponents>(component: T, props: ComponentInstance<typeof allowedDialogComponents[T]>['$props']) => {
        const marked = markRaw(allowedDialogComponents[component]);
        state.dialogs.push({id: id++, component: marked, props});
        console.log(state.dialogs);
    };

    const closeLastDialog = () => {
        if (state.dialogs.length > 0) {
            state.dialogs.pop();
        }
    }

    return { dialogs: readonly(dialogs), openDialog, closeLastDialog };
}