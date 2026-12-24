<template>
  <footer v-if="$page > 1 && $page < $nav.total" class="slide-page-number">{{ $page }} / {{ $nav.total }}</footer>
</template>

<style scoped>
.slide-page-number {
  position: absolute;
  bottom: 14px;
  right: 24px;
  z-index: 999;
  pointer-events: none;
  font-family: Inter, 'PingFang SC', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: 0.08em;
  color: #9a998f;
}
</style>
