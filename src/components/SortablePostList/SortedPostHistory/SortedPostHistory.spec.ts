import { describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import SortedPostHistory from "@/components/SortablePostList/SortedPostHistory/SortedPostHistory.vue";

vi.mock("@/core/services/PostService.ts", async () => {
  const originalImpl: typeof import("@/core/services/PostService.ts") =
    await import("@/core/services/PostService.ts");

  return {
    ...originalImpl,
    getPosts: vi.fn(),
  };
});

describe("SortedPostHistory", () => {
  const historyStub = [
    {
      timestamp: new Date("2000-01-01T00:00:00Z"),
      message: "message 1 stub",
      data: [
        {
          id: "id-0-stub",
          name: "name 0 stub",
        },
        {
          id: "id-1-stub",
          name: "name 1 stub",
        },
        {
          id: "id-2-stub",
          name: "name 2 stub",
        },
      ],
    },
    {
      timestamp: new Date("2000-01-01T00:01:00Z"),
      message: "message 2 stub",
      data: [
        {
          id: "id-1-stub",
          name: "name 1 stub",
        },
        {
          id: "id-0-stub",
          name: "name 0 stub",
        },
        {
          id: "id-2-stub",
          name: "name 2 stub",
        },
      ],
    },
  ];

  describe("renders HTML", () => {
    it("should render a list of posts", () => {
      // arrange
      const wrapper = mount(SortedPostHistory, {
        props: {
          history: historyStub,
        },
      });
      const listElements = wrapper.findAll("li");
      const listBtnElements = wrapper.findAll("li button");

      // assert
      expect(wrapper.find("h2").text()).toBe("List of actions commited");
      expect(
        listElements.map((listElement) => listElement.find("span").text()),
      ).toEqual(historyStub.map((history) => history.message));
      expect(listBtnElements).toHaveLength(historyStub.length);
    });
  });

  describe("handles button click event", () => {
    it("should emit historySelected event when button dispatches click event", async () => {
      // arrange
      const wrapper = mount(SortedPostHistory, {
        props: {
          history: historyStub,
        },
      });
      const listBtnElements = wrapper.findAll("li button");

      // act
      listBtnElements.at(0)?.trigger("click");
      await nextTick();

      // assert
      expect(wrapper.emitted("historySelected")?.[0]).toEqual([0]);
    });
  });
});
