import type { GetPostsResponse } from "@/infrastructure/api/posts/dto/PostDto.ts";

export const getPostsResponseFixture: GetPostsResponse[] = [
  {
    userId: 0,
    id: 0,
    title: "title 1 stub",
    body: "body 1 stub",
  },
];
