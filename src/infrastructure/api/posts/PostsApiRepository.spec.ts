import { describe, expect, it, vi } from "vitest";
import { PostsApiRepository } from "@/infrastructure/api/posts/PostsApiRepository.ts";
import { fakeApiClient } from "@/infrastructure/adapters/apiClients/fakeApiClient.ts";
import { getPostsResponseFixture } from "@/infrastructure/api/posts/dto/fixtures.ts";

describe("PostsApiRepository", () => {
  const postsApiRepository = new PostsApiRepository(fakeApiClient);

  describe("getPosts", () => {
    it("should return posts from API", async () => {
      // arrange
      fakeApiClient.get = vi
        .fn()
        .mockResolvedValueOnce(getPostsResponseFixture);

      // act
      const response = await postsApiRepository.getPosts();

      // assert
      expect(response).toEqual(getPostsResponseFixture);
      expect(fakeApiClient.get).toHaveBeenCalledWith(
        `https://jsonplaceholder.typicode.com/posts`,
      );
    });
  });
});
