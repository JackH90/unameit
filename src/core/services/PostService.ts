import type { PostServiceInterface } from "@/core/services/PostServiceInterface.ts";
import type { PostInterface } from "@/core/domains/PostInterface.ts";
import type { PostsApiRepository } from "@/infrastructure/api/posts/PostsApiRepository.ts";

export class PostService implements PostServiceInterface {
  constructor(private readonly postsApiRepository: PostsApiRepository) {}

  async getPosts(): Promise<PostInterface[]> {
    const response = await this.postsApiRepository.getPosts();

    return response.map((postDto) => ({
      id: postDto.id.toString(),
      name: postDto.title,
    }));
  }
}
