<script setup lang="ts">
import type { PostInterface } from "@/core/domains/PostInterface.ts";
import Post from "@/components/SortablePostList/Posts/Post/Post.vue";

defineProps<{
  posts: PostInterface[];
}>();
defineEmits<{
  (event: "upBtnClicked", payload: number): void;
  (event: "downBtnClicked", payload: number): void;
}>();
</script>

<template>
  <div class="post-list">
    <h1>Sortable Post List</h1>
    <TransitionGroup name="list" tag="ul" class="post-list__list">
      <li v-for="(post, index) in posts" :key="post.id">
        <Post
          :post="post"
          :is-first="index === 0"
          :is-last="index === posts.length - 1"
          @upBtnClicked="$emit('upBtnClicked', index)"
          @downBtnClicked="$emit('downBtnClicked', index)"
        />
      </li>
    </TransitionGroup>
  </div>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/02-tools/screen-sizes";

.post-list {
  h1 {
    margin: 10px 0 30px;
    color: var(--quaternary-foreground-color);
  }

  &__list {
    display: grid;
    gap: 15px;
    @include screen-sizes.for-tablet-portrait-up {
      gap: 30px;
    }
  }
}

// https://vuejs.org/examples/#list-transition
.list-move,
.list-enter-active,
.list-leave-active {
  transition: all 0.5s cubic-bezier(0.55, 0, 0.1, 1);
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: scaleY(0.01) translate(30px, 0);
}

.list-leave-active {
  position: absolute;
}
</style>
