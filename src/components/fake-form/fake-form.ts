import findElement from "../../common/utils/findElement";
import { defaultEvents, dialogTypes } from "../modal-dialog";
import fakeFormTemplate from "./fake-form.template";

class FakeForm extends HTMLElement {
  block: string | null;
  titleBox: Element;
  wrapper: Element;
  okButton: Element;
  cancelButton: Element;
  inputText: HTMLInputElement;
  inputPassword: HTMLInputElement;

  constructor() {
    super();
    this.block = "";
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = fakeFormTemplate();

    this.wrapper = findElement(shadow, ".form-block");
    this.titleBox = findElement(shadow, ".title");
    this.okButton = findElement(shadow, ".ok-button");
    this.cancelButton = findElement(shadow, ".cancel-button");
    this.inputText = findElement(shadow, ".input-text");

    this.inputPassword = findElement(shadow, ".input-password");
  }

  connectedCallback() {
    const shadow = this.shadowRoot;

    this.block = this.getAttribute("block");

    this.titleBox.textContent = `Form ${this.block}`;

    this.okButton.addEventListener("click", (_e) => {
      if (!shadow) return;
      const md = findElement(shadow, "modal-dialog");
      md.innerHTML = `
      <div slot="title">Information</div>
      <div slot="message">
        <div>ok</div>
        <div>Form ${this.block}</div>
        <div>Intut text: ${this.inputText.value}</div>
        <div>Input password: ${this.inputPassword.value}</div>
      </div>
      `;

      md.setAttribute("is-opened", "true");
      md.setAttribute("dialog-type", dialogTypes.info);
    });

    this.cancelButton.addEventListener("click", (_e) => {
      if (!shadow) return;
      const md = findElement(shadow, "modal-dialog");
      md.innerHTML = `
      <div slot="title">Warning</div>
      <div slot="message">
      <div>Cancel</div>
        <div>Form ${this.block}</div>
        <div>Intut text: ${this.inputText.value}</div>
        <div>Input password: ${this.inputPassword.value}</div>
      </div>
      `;
      md.setAttribute("is-opened", "true");
      md.setAttribute("dialog-type", dialogTypes.warning);
    });

    //adding modal dialog
    const modalDialog = document.createElement("modal-dialog");
    modalDialog.innerHTML = ``;

    modalDialog.addEventListener(defaultEvents.okEvent, (event) => {
      event.stopPropagation();
      alert('It was "Ok" button');
      modalDialog.setAttribute("is-opened", "false");
    });
    modalDialog.addEventListener(defaultEvents.cancelEvent, (event) => {
      event.stopPropagation();
      alert('It was "Cancel" button');
      modalDialog.setAttribute("is-opened", "false");
    });

    this.wrapper.appendChild(modalDialog);
  }
}

customElements.define("fake-form", FakeForm);
