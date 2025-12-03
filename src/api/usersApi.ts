import baseApi, { createURL } from "./baseApi";
import { POINTS } from "./constants";

const LIMIT_DEFAULT = "10";

export const getUsers = (page: string) => {
    const url = createURL(POINTS.users, {page, limit: LIMIT_DEFAULT})
    return baseApi.get(url);
};

export const getUserById = (userId: string) => {
    const url = `${POINTS.users}/${userId}`;
    return baseApi.get(url);
};

export const getUsersSearch = (search: string, page: string) => {
    const url = createURL(POINTS.users, { page, limit: LIMIT_DEFAULT, search });
  return baseApi.get(url);
};

export default {
  getUsers,
  getUserById,
  getUsersSearch,
};
