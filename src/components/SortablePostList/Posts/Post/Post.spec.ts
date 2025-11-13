import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import Post from "@/components/SortablePostList/Posts/Post/Post.vue";
import { nextTick } from "vue";

describe("Post", () => {
  const postStub = {
    id: "post-id-stub",
    name: "name stub",
  };

  describe("renders HTML", () => {
    it.each([
      {
        isFirst: false,
        isLast: false,
        upBtnExists: true,
        downBtnExists: true,
      },
      {
        isFirst: true,
        isLast: false,
        upBtnExists: false,
        downBtnExists: true,
      },
      {
        isFirst: false,
        isLast: true,
        upBtnExists: true,
        downBtnExists: false,
      },
      {
        isFirst: true,
        isLast: true,
        upBtnExists: false,
        downBtnExists: false,
      },
    ])(
      "should render a name and depending on position, also render up and down buttons",
      ({ isFirst, isLast, upBtnExists, downBtnExists }) => {
        // arrange
        const wrapper = mount(Post, {
          props: {
            post: postStub,
            isFirst,
            isLast,
          },
        });

        // assert
        expect(wrapper.text()).toBe(postStub.name);
        expect(wrapper.find('[data-testid="post-up-btn"]').exists()).toBe(
          upBtnExists,
        );
        expect(wrapper.find('[data-testid="post-down-btn"]').exists()).toBe(
          downBtnExists,
        );
      },
    );
  });

  describe("handles post-up-btn click event", () => {
    it("should emit upBtnClicked event when post-up-btn dispatches click event", async () => {
      // arrange
      const wrapper = mount(Post, {
        props: {
          post: postStub,
          isFirst: false,
          isLast: false,
        },
      });

      // act
      await wrapper.find('[data-testid="post-up-btn"]').trigger("click");
      await nextTick();

      // assert
      expect(wrapper.emitted("upBtnClicked")?.[0]).toEqual([]);
    });
  });

  describe("handles post-down-btn click event", () => {
    it("should emit downBtnClicked event when post-down-btn dispatches click event", async () => {
      // arrange
      const wrapper = mount(Post, {
        props: {
          post: postStub,
          isFirst: false,
          isLast: false,
        },
      });

      // act
      await wrapper.find('[data-testid="post-down-btn"]').trigger("click");
      await nextTick();

      // assert
      expect(wrapper.emitted("downBtnClicked")?.[0]).toEqual([]);
    });
  });
});
