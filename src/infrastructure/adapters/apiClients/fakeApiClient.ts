import type { ApiClientInterface } from "@/core/ports/apiClient";
import { vi } from "vitest";

export const fakeApiClient: ApiClientInterface = {
  get: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  delete: vi.fn(),
};
