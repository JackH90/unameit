import type { ApiClientInterface } from "@/core/ports/apiClient.ts";
import { type GetPostsResponse } from "@/infrastructure/api/posts/dto/PostDto.ts";

export class PostsApiRepository {
  constructor(private readonly apiClient: ApiClientInterface) {}

  getPosts(): Promise<GetPostsResponse[]> {
    return this.apiClient.get<GetPostsResponse[]>(
      `https://jsonplaceholder.typicode.com/posts`,
    );
  }
}
