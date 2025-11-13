import { describe, expect, it, vi } from "vitest";
import { PostService } from "@/core/services/PostService.ts";
import { fakeApiClient } from "@/infrastructure/adapters/apiClients/fakeApiClient.ts";
import { PostsApiRepository } from "@/infrastructure/api/posts/PostsApiRepository.ts";
import { getPostsResponseFixture } from "@/infrastructure/api/posts/dto/fixtures.ts";

describe("PostService", () => {
  const postsApiRepository = new PostsApiRepository(fakeApiClient);
  const postService = new PostService(postsApiRepository);

  describe("getPosts", () => {
    it("should return posts", async () => {
      // arrange
      const expectedResult = [
        {
          id: "0",
          name: "title 1 stub",
        },
      ];
      fakeApiClient.get = vi
        .fn()
        .mockResolvedValueOnce(getPostsResponseFixture);

      // act
      const response = await postService.getPosts();

      // assert
      expect(response).toEqual(expectedResult);
    });
  });
});
