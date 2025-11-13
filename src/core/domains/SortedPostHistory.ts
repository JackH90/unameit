import type { PostInterface } from "@/core/domains/PostInterface.ts";

export interface SortedPostHistoryInterface {
  timestamp: Date;
  message: string;
  data: PostInterface[];
}
