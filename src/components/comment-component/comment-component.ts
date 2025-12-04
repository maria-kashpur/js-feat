import { routes } from "../../router/routes";
import { goTo } from "../../router";
import { getComment } from "../../service/comments";
import commentTemplate from "./comment-component.template";
import findElement from "../../common/utils/findElement";

class CommentComponent extends HTMLElement {
  bottomBlock: Element;
  textBox: Element;
  userBox: Element;
  userAvatarBox: Element;
  userNameBox: Element;
  commentDateBox: Element;
  userName: any;

  constructor() {
    super();

    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = commentTemplate();

    this.bottomBlock = findElement(shadow, ".bottom-block");
    this.textBox = findElement(shadow, ".comment-text");
    this.userBox = findElement(shadow, ".comment-user");
    this.userAvatarBox = findElement(shadow, "user-avatar");
    this.userNameBox = findElement(shadow, ".user-name");
    this.commentDateBox = findElement(shadow, "date-formatted");
  }

  connectedCallback() {
    const id = this.getAttribute("id");
    const comment = getComment(id);

    const showPostButton = this.getAttribute("post-btn");
    
    if (showPostButton) {
      const postButton = document.createElement("button");
      postButton.setAttribute("class", "post-button");
      postButton.textContent = "Open post";
      postButton.addEventListener("click", (e) => {
        e.stopPropagation();
        const url = routes.Post.reverse({ post: comment.post.id });
        if (url) goTo(url);
      });
      this.bottomBlock.appendChild(postButton);
    }
    console.log(this.userAvatarBox);

    this.textBox.textContent = comment.text;
    this.userAvatarBox.setAttribute("user-name", comment.user.user_name);
    this.userName.textContent = comment.user.user_fullname;

    this.userBox.addEventListener("click", (e) => {
      e.stopPropagation();
      const url = routes.User.reverse({ user: comment.user.id });
      if (url) goTo(url);
    });

    this.commentDateBox.setAttribute("date", comment.createdAt);
  }
}

customElements.define("comment-component", CommentComponent);
