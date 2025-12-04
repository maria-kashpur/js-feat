import { render } from "../../router";
import linkStyles from "./link-component.scss?inline";

class LinkComponent extends HTMLElement {
  selected = false;
  static sheet = new CSSStyleSheet();

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });

    LinkComponent.sheet.replaceSync(linkStyles);
    shadow.adoptedStyleSheets = [LinkComponent.sheet];

    const link = document.createElement("a");
    shadow.appendChild(link);
  }

  connectedCallback() {
    const shadow = this.shadowRoot;
    const href = this.getAttribute("href");
    const link = shadow?.querySelector("a");
    if (!link || !href) return;

    link.href = href;
    link.textContent = this.getAttribute("text") ?? "";
    link.addEventListener("click", this.onClick);
  }

  onClick = (e: Event) => {
    e.preventDefault();
    if (!this.selected) {
      const target = e.target as HTMLAnchorElement;
      const { pathname: path } = new URL(target.href);
      window.history.pushState({ path }, path, path);
      render(path);
    }
  };

  static get observedAttributes() {
    return ["selected"];
  }

  attributeChangedCallback(name: string, _oldValue: string, newValue: string) {
    if (name === "selected") {
      this.updateStyle(newValue === "true");
    }
  }

  findElement(
    where: { querySelector: (arg0: string) => any },
    selector: string
  ) {
    const el = where.querySelector(selector);
    if (el) {
      return el;
    }
    throw new Error(`${selector} is not found`);
  }

  updateStyle(selected: boolean) {
    const link = this.shadowRoot?.querySelector("a");
    if (!link) return;

    this.selected = selected;
    if (selected) {
      link.classList.add("selected");
    } else {
      link.classList.remove("selected");
    }
  }
}

customElements.define("nav-link", LinkComponent);