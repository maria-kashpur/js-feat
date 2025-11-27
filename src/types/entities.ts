export interface Post {
  id: string;
  userId: string;
  createdAt: string;
  title: string;
  text: string;
  user: User;
}

export interface User {
  id: string;
  user_name: string;
  user_fullname: string;
}

export interface Comment {
  id: string;
  userId: string;
  createdAt: string;
  postId: string;
  text: string;
}