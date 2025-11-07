<script setup lang="ts">
// demo/src/App.vue
import { ref } from 'vue'
import {
  Button,
  Input 
} from '@monorepo-pjl/ui'

const textValue = ref('')
const numberValue = ref<number | string>('')
const passwordValue = ref('')
const searchValue = ref('')
const urlValue = ref('example')
const methodValue = ref('Hello')


</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 24px; padding: 24px; max-width: 720px;">
    <h2 style="margin: 0;">NmInput 组件示例</h2>
    <Button @click="methodValue = 'Clicked!'" >测试方法调用</Button>
    <!-- 1. 传参测试 -->
    <section>
      <h3 style="margin-bottom: 8px;">1. 传参测试</h3>
      <div style="display: flex; flex-wrap: wrap; gap: 12px;">
        <Input
          v-model="textValue"
          placeholder="文本输入"
          clearable
          style="width: 220px"
        />
        <Input
          v-model="numberValue"
          type="number"
          placeholder="数字输入"
          style="width: 220px"
        />
        <Input
          v-model="passwordValue"
          type="password"
          placeholder="密码输入"
          style="width: 220px"
        />
      </div>
    </section>

    <!-- 2. 插槽测试 -->
    <section>
      <h3 style="margin-bottom: 8px;">2. 插槽测试</h3>
      <div style="display: flex; flex-wrap: wrap; gap: 12px;">
        <Input
          v-model="searchValue"
          placeholder="搜索内容"
          style="width: 260px"
        >
          <template #prefix>
            <span style="color: #909399">🔍</span>
          </template>
        </Input>

        <Input v-model="urlValue" placeholder="网址" style="width: 260px">
          <template #prepend>https://</template>
          <template #append>.com</template>
        </Input>
      </div>
    </section>

    <!-- 3. 结果显示 -->
    <section>
      <h3 style="margin-bottom: 8px;">4. 结果显示</h3>
      <ul style="margin: 0; padding-left: 18px; color: #4b5563;">
        <li>文本：{{ textValue }} ({{ typeof textValue }})</li>
        <li>数字：{{ numberValue }} ({{ typeof numberValue }})</li>
        <li>密码：{{ passwordValue }}</li>
        <li>搜索：{{ searchValue }}</li>
        <li>网址：{{ urlValue }}</li>
        <li>方法测试：{{ methodValue }}</li>
      </ul>
    </section>
  </div>
</template>

