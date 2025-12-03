import baseApi, { createURL } from "./baseApi";
import { EXPAND_VALUES, POINTS } from "./constants";

const LIMIT_DEFAULT = "5";

export const getPosts = (page: string) => {
  const url = createURL(POINTS.posts, {
    page,
    limit: LIMIT_DEFAULT,
    expand: EXPAND_VALUES.user,
  });

  return baseApi.get(url);
};

export const getPostsByUser = (userId: string, page: string) => {
  const url = createURL(POINTS.posts, {
    userId,
    page,
    limit: LIMIT_DEFAULT,
    expand: EXPAND_VALUES.user,
  });

  return baseApi.get(url);
};

export const getPostById = (postId: string) => {
  const url = createURL(`${POINTS.posts}/${postId}`, {
    expand: EXPAND_VALUES.user,
  });
  return baseApi.get(url);
};

export const getPostsSearch = (search: string, page: string) => {
    const url = createURL(POINTS.posts, {
      search,
      page,
      limit: LIMIT_DEFAULT,
      expand: EXPAND_VALUES.user,
    });

    return baseApi.get(url);
};

export default {
  getPosts,
  getPostsByUser,
  getPostById,
  getPostsSearch,
};
