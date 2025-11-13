import type { ApiClientInterface } from "@/core/ports/apiClient";

export class FetchAdapter implements ApiClientInterface {
  async get<TResponse>(path: string): Promise<TResponse> {
    const response = await fetch(path);

    if (!response.ok) {
      throw new Error(`Failed to get ${path}: ${response.statusText}`);
    }

    return response.json();
  }

  async create<TResponse>(
    path: string,
    payload?: Record<string, unknown>,
  ): Promise<TResponse> {
    const response = await fetch(path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Failed to create ${path}: ${response.statusText}`);
    }

    return response.json();
  }

  async update<TResponse>(
    path: string,
    payload?: Record<string, unknown>,
  ): Promise<TResponse> {
    const response = await fetch(path, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Failed to update ${path}: ${response.statusText}`);
    }

    return response.json();
  }

  async delete<TResponse>(path: string): Promise<TResponse> {
    const response = await fetch(path, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Failed to delete ${path}: ${response.statusText}`);
    }

    return response.json();
  }
}
