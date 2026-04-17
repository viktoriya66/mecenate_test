import { env } from '../../config/env';
import { sessionStore } from '../../state/sessionStore';
import { ApiError } from './errors';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type QueryValue = string | number | boolean | null | undefined;

type RequestOptions = {
  method?: HttpMethod;
  query?: Record<string, QueryValue>;
  body?: unknown;
};

const buildUrl = (
  path: string,
  query?: Record<string, QueryValue>,
): string => {
  const url = new URL(`${env.apiBaseUrl}${path}`);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
};

export const apiRequest = async <TResponse>(
  path: string,
  options: RequestOptions = {},
): Promise<TResponse> => {
  const { method = 'GET', query, body } = options;

  const response = await fetch(buildUrl(path, query), {
    method,
    headers: {
      Authorization: `Bearer ${sessionStore.userUuid}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  let json: unknown = null;

  try {
    json = await response.json();
  } catch {
    json = null;
  }

  if (!response.ok) {
    const errorPayload = json as
      | {
          error?: {
            code?: string;
            message?: string;
          };
        }
      | null;

    throw new ApiError(
      errorPayload?.error?.message ?? 'Request failed',
      response.status,
      errorPayload?.error?.code,
    );
  }

  return json as TResponse;
};