import { apiServer, QUERIES } from "./constants";

const baseFetch = (url: string, config: RequestInit = {}, params?: object) => {
  return new Promise((resolve, reject) => {
    try {
      const _config = {
        ...config,
      };
      if (params) {
        _config["body"] = JSON.stringify(params);
      }
      window
        .fetch(`${apiServer}${url}`, {
          ..._config,
        })
        .then((response) => response.json())
        .then(resolve, reject);
    } catch (e) {
      reject(e);
    }
  });
};

const fetchGet = (url: string, config?: RequestInit | undefined) => {
    return baseFetch(url, config)
}

const fetchPost = (url: string, params ={}, config = {}) => {
    return baseFetch(url, {
        ...config,
        method: 'POST'
    }, params)
}

const fetchPut = (url: string, params ={}, config = {}) => {
    return baseFetch(url, {
        ...config,
        method: 'PUT'
    }, params)
}
const fetchPatch = (url: string, params ={}, config = {}) => {
    return baseFetch(url, {
        ...config,
        method: 'PATCH'
    }, params)
}

const fetchDelete = (url: string, params ={}, config = {}) => {
    return baseFetch(url, {
        ...config,
        method: 'DELETE'
    }, params)
}

type QueryKey = keyof typeof QUERIES;
type Queries = Partial<Record<QueryKey, string | string[]>>;

export function createURL(path: string, queries: Queries): string {
  const queryParts = Object.keys(queries).flatMap((el) => {
    const key = QUERIES[el as QueryKey];
    const val = queries[el as QueryKey];

    if (!key || val == null) return [];

    if (Array.isArray(val)) {
      return val.map((v) => `${key}=${encodeURIComponent(v)}`);
    }

    return `${key}=${encodeURIComponent(val)}`;
  });

  return queryParts.length ? `${path}?${queryParts.join("&")}` : path;
}

export default {
    get: fetchGet,
    post: fetchPost,
    put: fetchPut,
    patch: fetchPatch,
    delete: fetchDelete,
}