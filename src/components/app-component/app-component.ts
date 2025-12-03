import template from "./app-component.template"

class AppComponent extends HTMLElement {
  constructor() {
    super();

    const shadow = this.attachShadow({ mode: 'open' });
    shadow.innerHTML = template()
  }

  connectedCallback() {
    //const shadow = this.shadowRoot;
  }

}

customElements.define('app-component', AppComponent)

