import { goTo } from "../../router";
import { routes } from "../../router/routes";
import { highlightText } from "../../common/utils";
import { getPost } from "../../service/posts";
import postTemplate from "./post-component.template";
import findElement from "../../common/utils/findElement";

class PostComponent extends HTMLElement {
  postTitle: Element;
  postText: Element;
  userBox: Element;
  userAvatar: Element;
  userName: Element;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = postTemplate();

    this.postTitle = findElement(shadow, ".post-title");
    this.postText = findElement(shadow, ".post-text");
    this.userAvatar = findElement(shadow, "user-avatar");
    this.userBox = findElement(shadow, ".post-user");
    this.userName = findElement(shadow, ".user-name");
  }

  connectedCallback() {
    const id = this.getAttribute("id");
    const search = this.getAttribute("search");
    const post = getPost(id);

    this.postTitle.textContent = post.title;

    if (search) {
      this.postText.innerHTML = highlightText(post.text, search);
    } else {
      this.postText.textContent = post.text;
    }

    this.postText.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!id) return;
      const url = routes.Post.reverse({ post: id });
      goTo(url);
    });

    if (this.userAvatar.getAttribute("user-name")) {
        this.userAvatar.setAttribute("user-name", post.user.user_name);
    }

    this.userName.textContent = post.user.user_fullname;

    this.userBox.addEventListener("click", (e) => {
      e.stopPropagation();
      const url = routes.User.reverse({ user: post.user.id });
      goTo(url);
    });
  }
}

customElements.define("post-component", PostComponent);
