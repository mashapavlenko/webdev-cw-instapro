import { renderHeaderComponent } from "./header-component.js";
import { renderUploadImageComponent } from "./upload-image-component.js";
export function renderAddPostPageComponent({ appEl, onAddPostClick }) {
  let description = "";
  let imageUrl = "";
  const render = () => {
    // @TODO: Реализовать страницу добавления поста
    const appHtml = `
    <div class="page-container">
      <div class="header-container"></div>
      <textarea
      id="description"
      class="post-text"
      placeholder="Добавьте описание публикации..."
      ></textarea>
      <div class="upload-image-container"></div>
      <button class="button" id="add-button">Добавить</button>
    </div>
  `;

    appEl.innerHTML = appHtml;
    renderHeaderComponent({
      element: document.querySelector(".header-container"),
    });

    renderUploadImageComponent({
      element: document.querySelector(".upload-image-container"),
      onImageUrlChange(newImageUrl){
        imageUrl = newImageUrl;
      },
    });
    document.getElementById("description").addEventListener("input", (event) => {
      description = event.target.value;
    });

    document.getElementById("add-button").addEventListener("click", () => {
      onAddPostClick({
        description,
        imageUrl,
      });
    });
  };

  render();
}
