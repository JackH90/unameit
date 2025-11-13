<script setup lang="ts">
import SortablePostList from "./components/SortablePostList/SortablePostList.vue";
</script>

<template>
  <main>
    <SortablePostList />
  </main>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/02-tools/screen-sizes";

main {
  overflow: hidden;
  position: relative;
  max-width: 1200px;
  padding: 15px;
  margin: 0 auto;

  @include screen-sizes.for-tablet-portrait-up {
    padding: 30px;
  }
}
</style>
