export const apiServer = "http://localhost:1111";

export const POINTS = {
  users: "/users",
  posts: "/posts",
  comments: "/comments",
};

export const QUERIES = {
  limit: "_limit",
  per_page: "_per_page",
  page: "_page",
  search: "q",
  embed: "_embed", //  включить детские ресурсы
  expand: "_expand", // включить родительский ресурс
  sort: "_sort",
  order: '_order',

  userId: "userId",
} as const;


export const EXPAND_VALUES = {
  user: "user",
  post: "post"
};
