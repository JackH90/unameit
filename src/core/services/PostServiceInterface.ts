import type { PostInterface } from "@/core/domains/PostInterface.ts";

export interface PostServiceInterface {
  getPosts(): Promise<PostInterface[]>;
}
