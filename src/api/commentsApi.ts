import baseApi, { createURL } from "./baseApi";
import { EXPAND_VALUES, POINTS } from "./constants";

const LIMIT_DEFAULT = "10";

export const getCommentsByPost = (postId: string, page: string) => {
  const url = createURL(`${POINTS.posts}/${postId}${POINTS.comments}`, {
    page,
    limit: LIMIT_DEFAULT,
    expand: EXPAND_VALUES.user,
    sort: "createAt",
  });

  return baseApi.get(url);
};

export const getCommentsByUser = (userId: string, page: string) => {
  const url = createURL(POINTS.comments, {
    userId,
    page,
    limit: LIMIT_DEFAULT,
    expand: [EXPAND_VALUES.user, EXPAND_VALUES.post],
  });

  return baseApi.get(url);
};

export const getCommentsSearch = (search: string, page: string) => {
  const url = createURL(POINTS.comments, {
    search,
    page,
    limit: LIMIT_DEFAULT,
    expand: [EXPAND_VALUES.user, EXPAND_VALUES.post],
  });

  return baseApi.get(url);
};

export default {
  getCommentsByPost,
  getCommentsByUser,
};
