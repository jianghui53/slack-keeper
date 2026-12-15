<template>
  <image class="icon" :src="uri" :style="{ width: size + 'px', height: size + 'px' }" mode="aspectFit" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { svgToUri } from '@/utils/svg'

const props = withDefaults(defineProps<{ svg: string; size?: number }>(), { size: 24 })
const uri = computed(() => svgToUri(props.svg))
</script>

<style scoped>
.icon { display: block; flex-shrink: 0; }
</style>
