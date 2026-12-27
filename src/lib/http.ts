type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

const ACCESS_TOKEN_KEY = 'tinygrail:access-token';

function getAccessToken(): string | null {
  try {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  } catch {
    return null;
  }
}

/**
 * 小圣杯服务器通用响应结构
 * @template T - 响应数据的类型
 */
export interface TinygrailBaseResponse<T> {
  State: number;
  Value: T;
  Message?: string;
}

/** 把 params 序列化为查询串（数组按 `key[]` 展开，与原有行为一致） */
const buildQuery = (
  params?: Record<string, unknown>,
): string => {
  if (!params) return '';
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (Array.isArray(value)) {
      value.forEach((item) =>
        search.append(`${key}[]`, String(item)),
      );
    } else {
      search.append(key, String(value));
    }
  });
  const query = search.toString();
  return query ? `?${query}` : '';
};

const isAbsoluteUrl = (url: string) =>
  /^https?:\/\//i.test(url);

/**
 * 轻量 HTTP 封装（原生 fetch，无第三方依赖）。
 * 行为对齐原来的 axios 版本：JSON、带 cookie、超时、x-access-token 鉴权。
 */
export class HttpService {
  constructor(
    private readonly baseURL: string,
    private readonly timeout: number = 10000,
  ) {}

  private buildUrl(
    url: string,
    params?: Record<string, unknown>,
  ): string {
    const target = isAbsoluteUrl(url)
      ? url
      : `${this.baseURL.replace(/\/+$/, '')}/${url.replace(/^\/+/, '')}`;
    return `${target}${buildQuery(params)}`;
  }

  /** 相对路径默认走 tinygrail API；绝对地址只对 tinygrail.com/api 带令牌 */
  private shouldSendToken(url: string): boolean {
    if (!isAbsoluteUrl(url)) return true;
    try {
      const parsed = new URL(url);
      return (
        parsed.origin === 'https://tinygrail.com' &&
        parsed.pathname.startsWith('/api/')
      );
    } catch {
      return false;
    }
  }

  private async request<T>(
    method: HttpMethod,
    url: string,
    options: {
      params?: Record<string, unknown>;
      body?: object | string | Blob;
      headers?: Record<string, string>;
      timeout?: number;
      signal?: AbortSignal;
    } = {},
  ): Promise<T> {
    const isBlob =
      typeof Blob !== 'undefined' &&
      options.body instanceof Blob;
    const headers: Record<string, string> = {
      ...(options.headers ?? {}),
    };
    if (
      options.body !== undefined &&
      !isBlob &&
      !headers['Content-Type']
    ) {
      headers['Content-Type'] = 'application/json';
    }
    const token = this.shouldSendToken(url)
      ? getAccessToken()
      : null;
    if (token) headers['x-access-token'] = token;

    const controller = new AbortController();
    const abort = () => controller.abort();
    const timer = window.setTimeout(abort, options.timeout ?? this.timeout);
    if (options.signal?.aborted) abort();
    else options.signal?.addEventListener('abort', abort);

    try {
      const response = await fetch(
        this.buildUrl(url, options.params),
        {
          method,
          credentials: 'include',
          headers,
          body:
            options.body === undefined
              ? undefined
              : isBlob
                ? (options.body as Blob)
                : typeof options.body === 'string'
                  ? options.body
                  : JSON.stringify(options.body),
          signal: controller.signal,
        },
      );

      if (!response.ok) {
        let detail = '';
        try {
          const data = (await response.json()) as {
            Message?: string;
            message?: string;
          };
          detail = data?.Message ?? data?.message ?? '';
        } catch {
          // 非 JSON 错误体直接忽略
        }
        throw new Error(
          `请求失败：${response.status} ${detail}`.trim(),
        );
      }

      const text = await response.text();
      return (text ? JSON.parse(text) : null) as T;
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new Error('请求超时，请稍后重试');
        }
        if (error.message.startsWith('请求失败')) throw error;
      }
      throw new Error('网络连接异常，请检查网络设置');
    } finally {
      window.clearTimeout(timer);
      options.signal?.removeEventListener('abort', abort);
    }
  }

  public get<T = any>(
    url: string,
    params?: object,
    options?: { timeout?: number; signal?: AbortSignal },
  ): Promise<T> {
    return this.request<T>('GET', url, {
      ...options,
      params: params as Record<string, unknown> | undefined,
    });
  }

  public post<T = any>(
    url: string,
    data?: object | string,
    config?: { headers?: Record<string, string>; signal?: AbortSignal },
  ): Promise<T> {
    return this.request<T>('POST', url, {
      body: data,
      ...config,
    });
  }

  public put<T = any>(
    url: string,
    data?: object | Blob,
    config?: { headers?: Record<string, string> },
  ): Promise<T> {
    return this.request<T>('PUT', url, {
      body: data,
      ...config,
    });
  }

  public delete<T = any>(
    url: string,
    params?: object,
  ): Promise<T> {
    return this.request<T>('DELETE', url, {
      params: params as Record<string, unknown> | undefined,
    });
  }
}

export const httpService = new HttpService(
  'https://tinygrail.com/api',
);
