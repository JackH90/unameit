<script lang="ts" setup>
import type { SortedPostHistoryInterface } from "@/core/domains/SortedPostHistory.ts";

defineProps<{
  history: SortedPostHistoryInterface[];
}>();
defineEmits<{
  (event: "historySelected", payload: number): void;
}>();
</script>

<template>
  <div class="sorted-post-history">
    <h2>List of actions commited</h2>
    <TransitionGroup
      name="history"
      tag="ul"
      class="sorted-post-history__history"
    >
      <li v-for="(item, index) in history" :key="item.timestamp.toUTCString()">
        <span>{{ item.message }}</span>
        <button type="button" @click="$emit('historySelected', index)">
          Time travel
        </button>
      </li>
    </TransitionGroup>
  </div>
</template>

<style lang="scss" scoped>
.sorted-post-history {
  overflow: hidden;
  box-shadow: 0 5px 10px -5px #aaaaaa;
  border-radius: 5px;
  background-color: #f5f5f5;

  h2 {
    padding: 20px;
    background-color: var(--secondary-background-color);
  }

  ul {
    padding: 20px;
  }

  li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 10px;
    border: 1px solid #f1f1f1;
    margin-bottom: -1px;
    background-color: var(--secondary-background-color);
    box-shadow: 0 5px 10px -5px #aaaaaa;

    &:first-child {
      border-top-left-radius: 3px;
      border-top-right-radius: 3px;
    }
    &:last-child {
      border-bottom-right-radius: 3px;
      border-bottom-left-radius: 3px;
    }
  }

  button {
    padding: 10px 20px;
    border: none;
    margin: 0;
    border-radius: 3px;
    background-color: var(--tertiary-background-color);
    white-space: nowrap;
    color: var(--tertiary-foreground-color);
  }
}

.history-move,
.history-enter-active,
.history-leave-active {
  transition: all 0.5s cubic-bezier(0.55, 0, 0.1, 1);
}

.history-enter-from,
.history-leave-to {
  opacity: 0;
  transform: scaleY(0.01) translate(30px, 0);
}

.history-leave-active {
  position: absolute;
}
</style>
