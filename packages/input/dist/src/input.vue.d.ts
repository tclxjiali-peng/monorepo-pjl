interface Props {
    modelValue?: string | number | null;
    type?: string;
}
declare var __VLS_13: string | number, __VLS_14: any;
type __VLS_Slots = {} & {
    [K in NonNullable<typeof __VLS_13>]?: (props: typeof __VLS_14) => any;
};
declare const __VLS_base: import("vue").DefineComponent<Props, {
    focus: () => void | undefined;
    blur: () => void | undefined;
    clear: () => void | undefined;
    select: () => void | undefined;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    input: (value: string | number | null | undefined) => any;
    "update:modelValue": (value: string | number | null | undefined) => any;
    change: (value: string | number | null | undefined) => any;
    focus: (event: Event) => any;
    blur: (event: Event) => any;
}, string, import("vue").PublicProps, Readonly<Props> & Readonly<{
    onInput?: ((value: string | number | null | undefined) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string | number | null | undefined) => any) | undefined;
    onChange?: ((value: string | number | null | undefined) => any) | undefined;
    onFocus?: ((event: Event) => any) | undefined;
    onBlur?: ((event: Event) => any) | undefined;
}>, {
    type: string;
    modelValue: string | number | null;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
