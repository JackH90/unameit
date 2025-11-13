import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import Post from "@/components/SortablePostList/Posts/Post/Post.vue";
import { nextTick } from "vue";
import PostList from "@/components/SortablePostList/Posts/PostList.vue";

describe("PostList", () => {
  const postsStub = [
    {
      id: "post-id-0-stub",
      name: "name 0 stub",
    },
    {
      id: "post-id-1-stub",
      name: "name 1 stub",
    },
    {
      id: "post-id-2-stub",
      name: "name 2 stub",
    },
  ];

  describe("renders HTML", () => {
    it("should render a title and a list with posts", () => {
      // arrange
      const wrapper = mount(PostList, {
        props: {
          posts: postsStub,
        },
      });
      const postComponents = wrapper.findAllComponents(Post);
      const firstPostComponent = postComponents.at(0);
      const middlePostComponent = postComponents.at(1);
      const lastPostComponent = postComponents.at(2);

      // assert
      expect(wrapper.find("h1").text()).toBe("Sortable Post List");
      expect(postComponents).toHaveLength(postsStub.length);
      expect(firstPostComponent?.props("isFirst")).toBe(true);
      expect(firstPostComponent?.props("isLast")).toBe(false);
      expect(middlePostComponent?.props("isFirst")).toBe(false);
      expect(middlePostComponent?.props("isLast")).toBe(false);
      expect(lastPostComponent?.props("isFirst")).toBe(false);
      expect(lastPostComponent?.props("isLast")).toBe(true);
    });
  });

  describe("handles post events", () => {
    it("should emit upBtnClicked event when Post component emits upBtnClicked event", async () => {
      // arrange
      const wrapper = mount(PostList, {
        props: {
          posts: postsStub,
        },
      });
      const postComponents = wrapper.findAllComponents(Post);

      // act
      postComponents.at(0)?.vm.$emit("upBtnClicked", 0);
      await nextTick();

      // assert
      expect(wrapper.emitted("upBtnClicked")?.[0]).toEqual([0]);
    });

    it("should emit downBtnClicked event when Post component emits downBtnClicked event", async () => {
      // arrange
      const wrapper = mount(PostList, {
        props: {
          posts: postsStub,
        },
      });
      const postComponents = wrapper.findAllComponents(Post);

      // act
      postComponents.at(0)?.vm.$emit("downBtnClicked", 0);
      await nextTick();

      // assert
      expect(wrapper.emitted("downBtnClicked")?.[0]).toEqual([0]);
    });
  });
});
