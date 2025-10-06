import { QueryClient } from "@tanstack/react-query";

async function handleFetch(url: string, options?: RequestInit) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    credentials: "include",
  });

  if (!response.ok) {
    if (response.status >= 500) {
      throw new Error(`${response.status}: ${response.statusText}`);
    }

    const message = await response.text();
    throw new Error(message || `${response.status}: ${response.statusText}`);
  }

  return response.json();
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }) => {
        const url = queryKey[0] as string;
        return handleFetch(url);
      },
      staleTime: Infinity,
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

type ApiRequestOptions = RequestInit & {
  data?: unknown;
};

export async function apiRequest(
  url: string,
  { data, ...options }: ApiRequestOptions = {}
) {
  const isFormData = data instanceof FormData;
  const requestOptions: RequestInit = {
    ...options,
    headers: isFormData
      ? options.headers
      : {
          "Content-Type": "application/json",
          ...options.headers,
        },
    body: data
      ? isFormData
        ? (data as FormData)
        : JSON.stringify(data)
      : undefined,
  };

  return handleFetch(url, requestOptions);
}
