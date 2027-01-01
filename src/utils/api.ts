const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

export const apiUrl = (path: string) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${API_BASE_URL}${normalizedPath}`
}

export const requestJson = async <T>(
  path: string,
  options?: RequestInit,
  timeoutMs = 10000
): Promise<T> => {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(apiUrl(path), {
      ...options,
      signal: options?.signal ?? controller.signal
    })
    const result = await response.json().catch(() => null)

    if (!response.ok) {
      throw new Error(result?.message || `请求失败（${response.status}）`)
    }

    return result as T
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('请求超时，请检查网络或后端服务状态')
    }
    throw error
  } finally {
    window.clearTimeout(timer)
  }
}
