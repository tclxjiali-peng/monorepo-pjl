<script setup lang="ts">
import { hello } from '@monorepo-pjl/shared';

const props = withDefaults(defineProps<{
  text?: string;
}>(), {
  text: 'World',
});

function clickHandler() {
  hello(props.text);
}
</script>

<template>
  <button class="openx-button text-blue-500 ml-2px cursor-pointer" @click="clickHandler">
    <slot></slot>
  </button>
</template>

