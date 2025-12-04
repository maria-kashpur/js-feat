import appConstants from "../common/constants";

import MainPage from "../pages/main.template";
import PostsPage from "../pages/posts.template";
import UsersPage from "../pages/users.template";
import PostPage from "../pages/post.template";
import UserPage from "../pages/user.template";
import UserPostsPage from "../pages/userPosts.template";
import UserCommentsPage from "../pages/userComments.template";

import topBlock from "../pages/main/top.template";
import leftBlock from "../pages/main/left.template";
import rightBlock from "../pages/main/right.template";
import bottomBlock from "../pages/main/bottom.template";
import { compileRoute, generatePage } from ".";

const DATA_ROUTER = [
  {
    name: "Main",
    path: appConstants.routes.index,
    page: generatePage(MainPage, {
      topBlock,
      leftBlock,
      rightBlock,
      bottomBlock,
    }),
  },
  {
    name: "Posts",
    path: appConstants.routes.posts,
    page: PostsPage,
  },
  {
    name: "PostsSearch",
    path: appConstants.routes.postsSearch,
    page: PostsPage,
  },
  {
    name: "Users",
    path: appConstants.routes.users,
    page: UsersPage,
  },
  {
    name: "UsersSearch",
    path: appConstants.routes.usersSearch,
    page: UsersPage,
  },
  {
    name: "Post",
    path: appConstants.routes.post,
    page: PostPage,
  },
  {
    name: "User",
    path: appConstants.routes.user,
    page: UserPage,
  },
  {
    name: "UserPosts",
    path: appConstants.routes.userPosts,
    page: UserPostsPage,
  },
  {
    name: "UserComments",
    path: appConstants.routes.userComments,
    page: UserCommentsPage,
  },
];

export const routes = DATA_ROUTER.reduce(
  (acc: { [key: string]: ReturnType<typeof compileRoute> }, el) => {
    const { name, path } = el;
    acc[name] = compileRoute(path);
    return acc;
  }, {});


export const routesWithPages = DATA_ROUTER.map((el) => {
  const {name, page} = el;
  return {route: routes[name], page};
})
