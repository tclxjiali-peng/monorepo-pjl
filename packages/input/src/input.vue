<template>
  <ElInput
    v-model="inputValue"
    v-bind="forwardedAttrs"
    :type="props.type"
    :ref="setElInputRef"
    @focus="handleFocus"
    @blur="handleBlur"
  >
    <template v-for="(_, name) in $slots" #[name]="slotProps" :key="name">
      <slot :name="name" v-bind="slotProps" />
    </template>
  </ElInput>
</template>

<script setup lang="ts">
import { ElInput } from 'element-plus';
import 'element-plus/es/components/input/style/css';
import { computed, ref, useAttrs } from 'vue';
import type { ComponentPublicInstance } from 'vue';
import type { InputInstance } from 'element-plus';

defineOptions({
  name: 'NmInput',
  inheritAttrs: false,
});

interface Props {
  modelValue?: string | number | null;
  type?: string;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
});

const attrs = useAttrs();

const forwardedAttrs = computed(() => {
  const rest: Record<string, unknown> = { ...attrs };
  delete rest.type;
  delete rest.modelValue;
  return rest;
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | null | undefined): void;
  (e: 'change', value: string | number | null | undefined): void;
  (e: 'input', value: string | number | null | undefined): void;
  (e: 'focus', event: Event): void;
  (e: 'blur', event: Event): void;
}>();

const inputValue = computed({
  get() {
    if (props.type === 'number' && typeof props.modelValue === 'string') {
      const parsed = parseFloat(props.modelValue);
      return Number.isNaN(parsed) ? props.modelValue : parsed;
    }
    return props.modelValue;
  },
  set(value: string | number | null | undefined) {
    let processed: string | number | null | undefined = value;

    if (props.type === 'number' && typeof value === 'string') {
      if (value.trim() === '') {
        processed = undefined;
      } else {
        const parsed = parseFloat(value);
        processed = Number.isNaN(parsed) ? value : parsed;
      }
    }

    emit('update:modelValue', processed);
    emit('input', processed);
    emit('change', processed);
  },
});

const handleFocus = (event: Event) => {
  emit('focus', event);
};

const handleBlur = (event: Event) => {
  emit('blur', event);
};

const elInputRef = ref<InputInstance | null>(null);

const setElInputRef = (instance: Element | ComponentPublicInstance | null) => {
  elInputRef.value = instance as InputInstance | null;
};

defineExpose({
  focus: () => elInputRef.value?.focus(),
  blur: () => elInputRef.value?.blur(),
  clear: () => elInputRef.value?.clear(),
  select: () => elInputRef.value?.select(),
});
</script>

<style scoped>
/* Scoped overrides for Element Plus input can live here when needed. */
</style>
