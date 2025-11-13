import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SortablePostList from "@/components/SortablePostList/SortablePostList.vue";
import PostList from "@/components/SortablePostList/Posts/PostList.vue";
import SortedPostHistory from "@/components/SortablePostList/SortedPostHistory/SortedPostHistory.vue";
import { nextTick } from "vue";

const getPostsMock = vi.fn();

vi.mock("@/core/services/PostService.ts", () => {
  const MockPostService = vi.fn(() => ({
    getPosts: getPostsMock,
  }));

  return { PostService: MockPostService };
});

describe("SortablePostList", () => {
  const postsStub = [
    { id: "1", name: "Post A" },
    { id: "2", name: "Post B" },
    { id: "3", name: "Post C" },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2000-01-01T00:00:00Z"));
    getPostsMock.mockResolvedValue(postsStub);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("renders HTML", () => {
    it("should render loading state when fetching posts", async () => {
      // arrange
      const wrapper = mount(SortablePostList);

      // assert
      expect(wrapper.find(".loading").exists()).toBe(true);
      expect(wrapper.find(".error").exists()).toBe(false);
      expect(wrapper.findComponent(PostList).exists()).toBe(false);
    });

    it("should render posts", async () => {
      // arrange
      const wrapper = mount(SortablePostList);
      await flushPromises();

      //assert
      expect(wrapper.find(".loading").exists()).toBe(false);
      expect(wrapper.find(".error").exists()).toBe(false);
      expect(wrapper.findComponent(PostList).exists()).toBe(true);
    });

    it("should render error message when fetching posts fails", async () => {
      // arrange
      const consoleErrorSpy = vi
        .spyOn(console, "error")
        .mockImplementation(() => {});
      getPostsMock.mockRejectedValueOnce(new Error("API error"));
      const wrapper = mount(SortablePostList);
      await flushPromises();

      // assert
      expect(wrapper.find(".loading").exists()).toBe(false);
      expect(wrapper.find(".error").exists()).toBe(true);
      expect(wrapper.findComponent(PostList).exists()).toBe(false);

      consoleErrorSpy.mockRestore();
    });
  });

  describe("handles PostList events", () => {
    it("should move a post up and log action when PostList component dispatches upBtnClicked event", async () => {
      // arrange
      const wrapper = mount(SortablePostList);
      await flushPromises();
      const postList = wrapper.findComponent(PostList);

      // act
      postList.vm.$emit("upBtnClicked", 1);
      await nextTick();

      // assert
      expect(postList.props("posts")).toEqual([
        { id: "2", name: "Post B" },
        { id: "1", name: "Post A" },
        { id: "3", name: "Post C" },
      ]);
      expect(wrapper.findComponent(SortedPostHistory).props("history")).toEqual(
        [
          {
            timestamp: new Date("2000-01-01T00:00:00Z"),
            message: 'Moved "Post B" from index 1 to index 0',
            data: postsStub,
          },
        ],
      );
    });

    it("should move a post down and log action when PostList component dispatches downBtnClicked event", async () => {
      // arrange
      const wrapper = mount(SortablePostList);
      await flushPromises();
      const postList = wrapper.findComponent(PostList);

      // act
      postList.vm.$emit("downBtnClicked", 0);
      await nextTick();

      // assert
      expect(postList.props("posts")).toEqual([
        { id: "2", name: "Post B" },
        { id: "1", name: "Post A" },
        { id: "3", name: "Post C" },
      ]);
      expect(wrapper.findComponent(SortedPostHistory).props("history")).toEqual(
        [
          {
            timestamp: new Date("2000-01-01T00:00:00Z"),
            message: 'Moved "Post A" from index 0 to index 1',
            data: postsStub,
          },
        ],
      );
    });
  });

  describe("handles SortedPostHistory historySelected event", () => {
    it("should restore previous posts from history when onHistorySelected is emitted", async () => {
      // arrange
      const wrapper = mount(SortablePostList);
      await flushPromises();
      const postListComponent = wrapper.findComponent(PostList);

      // act
      postListComponent.vm.$emit("downBtnClicked", 0);
      await nextTick();
      wrapper.findComponent(SortedPostHistory).vm.$emit("historySelected", 0);
      await nextTick();

      // assert
      expect(postListComponent.props("posts")).toEqual(postsStub);
      expect(wrapper.findComponent(SortedPostHistory).exists()).toBe(false);
    });
  });
});
