export interface ApiClientInterface {
  get: <TResponse = unknown>(path: string) => Promise<TResponse>;
  create: <TResponse = unknown>(
    path: string,
    payload?: Record<string, unknown>,
  ) => Promise<TResponse>;
  update: <TResponse = unknown>(
    path: string,
    payload?: Record<string, unknown>,
  ) => Promise<TResponse>;
  delete: <TResponse = unknown>(path: string) => Promise<TResponse>;
}
