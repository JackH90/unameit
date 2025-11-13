<script setup lang="ts">
import { computed, ref } from "vue";
import type { PostInterface } from "@/core/domains/PostInterface.ts";
import type { SortedPostHistoryInterface } from "@/core/domains/SortedPostHistory.ts";
import SortedPostHistory from "./SortedPostHistory/SortedPostHistory.vue";
import PostList from "@/components/SortablePostList/Posts/PostList.vue";
import {
  usePostService,
} from "@/components/SortablePostList/context/sortablePostListContext.ts";

const postService = usePostService();
const posts = ref<PostInterface[]>([]);
const history = ref<SortedPostHistoryInterface[]>([]);
const isLoading = ref(false);
const hasError = ref(false);
const hasHistory = computed(() => !!history.value.length);

const logHistory = (log: SortedPostHistoryInterface): void => {
  history.value.unshift(log);
};
const movePost = (fromIndex: number, toIndex: number): void => {
  const currentPost = posts.value[fromIndex];

  if (!currentPost) {
    return;
  }

  logHistory({
    timestamp: new Date(),
    message: `Moved "${currentPost.name}" from index ${fromIndex} to index ${toIndex}`,
    data: posts.value,
  });

  const newPosts = [...posts.value];

  newPosts.splice(fromIndex, 1);
  newPosts.splice(toIndex, 0, currentPost);

  posts.value = newPosts;
};
const onUpBtnClicked = (index: number): void => {
  if (index <= 0) {
    return;
  }

  movePost(index, index - 1);
};
const onDownBtnClicked = (index: number): void => {
  if (index >= posts.value.length - 1) {
    return;
  }

  movePost(index, index + 1);
};
const onHistorySelected = (selectedIndex: number): void => {
  const selectedHistory = history.value[selectedIndex];

  if (!selectedHistory) {
    return;
  }

  posts.value = selectedHistory.data;
  history.value = history.value.slice(selectedIndex + 1);
};
const getPosts = async (): Promise<void> => {
  hasError.value = false;
  isLoading.value = true;
  try {
    const response = await postService.getPosts();
    const MAX_POSTS = 5;

    posts.value = response.slice(0, MAX_POSTS);
  } catch (e) {
    console.error(e);
    hasError.value = true;
  } finally {
    isLoading.value = false;
  }
};

getPosts();
</script>

<template>
  <div class="sortable-post-list">
    <div class="loading" v-if="isLoading">loading...</div>
    <div class="error" v-else-if="hasError">
      Something went wrong. Please try again at a later moment.
    </div>
    <template v-else>
      <div class="sortable-post-list__layout">
        <div class="sortable-post-list__posts">
          <PostList
            :posts="posts"
            @upBtnClicked="onUpBtnClicked"
            @downBtnClicked="onDownBtnClicked"
          />
        </div>
        <div class="sortable-post-list__history">
          <SortedPostHistory
            v-if="hasHistory"
            :history="history"
            @historySelected="onHistorySelected"
          />
        </div>
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.sortable-post-list {
  &__layout {
    display: grid;
    gap: 50px;

    @media screen and (min-width: 750px) {
      grid-template-columns: 1fr 1fr;
    }
  }
}

// https://vuejs.org/examples/#list-transition
.posts-move,
.posts-enter-active,
.posts-leave-active {
  transition: all 0.5s cubic-bezier(0.55, 0, 0.1, 1);
}

.posts-enter-from,
.posts-leave-to {
  opacity: 0;
  transform: scaleY(0.01) translate(30px, 0);
}

.posts-leave-active {
  position: absolute;
}
</style>
