import type { Input } from 'ky'
import ky from 'ky'

const getBody = <T>(c: Response | Request): Promise<T> => {
  const contentType = c.headers.get('content-type')

  if (contentType && contentType.includes('application/json')) {
    return c.json()
  }

  if (contentType && contentType.includes('application/octet-stream')) {
    return c.blob() as Promise<T>
  }

  return c.text() as Promise<T>
}

const getUrl = (contextUrl: string): string => {
  const url = new URL(contextUrl)
  const pathname = url.pathname
  const search = url.search
  const baseUrl = process.env.NODE_ENV === 'production' ? 'productionBaseUrl' : 'http://localhost:3000'

  const requestUrl = new URL(`${baseUrl}${pathname}${search}`)

  return requestUrl.toString()
}

const getHeaders = (headers?: HeadersInit): HeadersInit => {
  return {
    ...headers,
    Authorization: 'token',
    'Content-Type': 'multipart/form-data',
  }
}

export const requestClient = async <T>(url: Input, opts: RequestInit) => {
  const requestUrl = getUrl(url as string)
  const requestHeaders = getHeaders(opts.headers)

  const requestInit: RequestInit = {
    ...opts,
    headers: requestHeaders,
  }
  const res = await ky<T>(requestUrl, requestInit)

  return await getBody<T>(res)
}
