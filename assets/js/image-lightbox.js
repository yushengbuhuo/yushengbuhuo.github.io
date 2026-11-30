function mountImageLightbox(selector, buttonClass) {
  const dialog = document.querySelector(".image-lightbox");
  if (!dialog) return;
  const largeImage = dialog.querySelector("img");

  for (const image of document.querySelectorAll(selector)) {
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = buttonClass;
    trigger.setAttribute("aria-label", image.alt ? "放大查看：" + image.alt : "放大查看图片");
    image.replaceWith(trigger);
    trigger.append(image);
    trigger.addEventListener("click", () => {
      largeImage.src = image.currentSrc || image.src;
      largeImage.alt = image.alt;
      dialog.showModal();
    });
  }

  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}
