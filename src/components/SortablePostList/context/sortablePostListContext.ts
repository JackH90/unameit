import { PostsApiRepository } from '@/infrastructure/api/posts/PostsApiRepository.ts'
import { apiClient } from '@/infrastructure/adapters/apiClients/apiClient.ts'
import { PostService } from '@/core/services/PostService.ts'

export const usePostService = () => {
  const postsApiRepository = new PostsApiRepository(apiClient);

  return new PostService(postsApiRepository);
}