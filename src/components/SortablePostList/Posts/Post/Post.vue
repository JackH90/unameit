<script lang="ts" setup>
import type { PostInterface } from "@/core/domains/PostInterface.ts";

defineProps<{
  post: PostInterface;
  isFirst: boolean;
  isLast: boolean;
}>();
defineEmits<{
  (event: "upBtnClicked"): void;
  (event: "downBtnClicked"): void;
}>();
</script>

<template>
  <div class="post">
    {{ post.name }}
    <div class="post__actions">
      <button
        v-if="!isFirst"
        type="button"
        data-testid="post-up-btn"
        aria-label="Move post up"
        title="Move up"
        @click="$emit('upBtnClicked')"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M11.78 9.78a.75.75 0 0 1-1.06 0L8 7.06 5.28 9.78a.75.75 0 0 1-1.06-1.06l3.25-3.25a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06Z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
      <button
        v-if="!isLast"
        type="button"
        data-testid="post-down-btn"
        aria-label="Move post down"
        title="Move down"
        @click="$emit('downBtnClicked')"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/01-settings/color";

.post {
  display: grid;
  grid-template-columns: 1fr 20px;
  align-items: center;
  height: 100px;
  padding: 20px 15px;
  border-radius: 5px;
  background-color: var(--secondary-background-color);
  box-shadow: 0 5px 10px -5px #aaaaaa;

  &__actions {
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 100%;

    &:has(:nth-child(2)) {
      justify-content: space-between;
    }
  }

  button {
    width: 20px;
    color: color.$purple;
  }

  svg {
    display: block;
  }
}
</style>
