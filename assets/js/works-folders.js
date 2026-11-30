(() => {
  "use strict";

  const archive = document.querySelector(".work-showcase-list");
  if (!archive) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const projects = Array.from(archive.querySelectorAll(".work-showcase"));
  const animations = new WeakMap();
  const detail = document.createElement("section");
  detail.className = "archive-detail";
  detail.setAttribute("aria-label", "作品详情");
  archive.after(detail);

  const pet = document.createElement("div");
  pet.className = "archive-pet";
  pet.setAttribute("aria-hidden", "true");
  for (const part of ["body", "eye-left", "eye-right"]) {
    const image = new Image();
    image.src = "assets/images/pet/pet-primary-" + part + ".png";
    image.alt = "";
    image.loading = "lazy";
    pet.append(image);
  }
  archive.insertBefore(pet, projects[4] || null);

  function lookAt(card) {
    const center = pet.getBoundingClientRect();
    const target = card?.getBoundingClientRect();
    const x = target ? target.x + target.width / 2 - center.x - center.width / 2 : 0;
    const y = target ? target.y + target.height / 2 - center.y - center.height / 2 : 0;
    const distance = Math.max(1, Math.hypot(x, y));
    const travel = reduceMotion.matches ? 0 : center.width * .038;
    pet.style.setProperty("--look-x", (x / distance * travel) + "px");
    pet.style.setProperty("--look-y", (y / distance * travel) + "px");
  }

  function updateLayout() {
    const ring = projects.length === 8 && projects.every(project => !project.hidden);
    archive.classList.toggle("has-pet-ring", ring);
    pet.hidden = !ring;
    lookAt(null);
  }
  updateLayout();

  const animatePanel = (panel, expand, immediate = false) => {
    animations.get(panel)?.cancel();
    if (immediate || reduceMotion.matches || typeof panel.animate !== "function") {
      panel.hidden = !expand;
      panel.style.removeProperty("height");
      panel.style.removeProperty("opacity");
      return;
    }

    if (expand) panel.hidden = false;
    const startHeight = expand ? 0 : panel.getBoundingClientRect().height;
    const endHeight = expand ? panel.scrollHeight : 0;
    const animation = panel.animate([
      { height: `${startHeight}px`, opacity: expand ? 0 : 1 },
      { height: `${endHeight}px`, opacity: expand ? 1 : 0 }
    ], {
      duration: expand ? 380 : 280,
      easing: "cubic-bezier(.2,.75,.2,1)"
    });
    animations.set(panel, animation);
    animation.finished.then(() => {
      if (animations.get(panel) !== animation) return;
      panel.hidden = !expand;
      panel.style.removeProperty("height");
      panel.style.removeProperty("opacity");
      animations.delete(panel);
    }).catch(() => {});
  };

  const cardCopy = {
    farworld: ["FARWORLD BEACON", "经营星际基地，建造星际母舰", "游戏美术", "模拟策略"],
    anchorstage: ["AnchorStage", "移动道具锚点，逐拍解谜", "游戏美术", "Game Jam"],
    "ink-mountains": ["笔墨山河", "水墨风昼夜策略塔防", "游戏美术", "策略塔防"],
    "office-jam": ["决战办公室之巅", "办公用品主题动作原型", "游戏美术", "Game Jam"],
    "graphic-foundation": ["平面绘画与造型基础", "静物明暗与色彩练习", "平面绘画", "造型基础"],
    mech: ["无畏机甲 PBR 全流程", "机甲建模、材质与渲染", "3D 美术", "机甲"],
    "character-design": ["角色设计与塑造", "从概念线稿到角色雕刻", "角色设计", "3D 造型"],
    scene: ["场景渲染测试", "两组雪景的构图与光色", "3D 美术", "场景渲染"]
  };

  projects.forEach((project, projectIndex) => {
    const header = project.querySelector(":scope > .work-showcase-header");
    if (!header) return;

    const title = header.querySelector("h2")?.textContent.trim() || `项目 ${projectIndex + 1}`;
    const body = document.createElement("div");
    body.className = "work-folder-body";
    body.id = `${project.id || `work-${projectIndex + 1}`}-folder`;
    const bodyInner = document.createElement("div");
    bodyInner.className = "work-folder-body-inner";
    const heading = document.createElement("h2");
    heading.textContent = title;
    heading.tabIndex = -1;
    const close = document.createElement("button");
    close.type = "button";
    close.className = "button button-soft";
    close.textContent = "收起";
    close.onclick = () => {
      setProjectExpanded(project, false);
      project._folder.trigger.focus();
    };
    bodyInner.append(heading);
    const copy = cardCopy[project.id];
    if (copy) {
      const [name, description, ...categories] = copy;
      const metadata = document.createElement("div");
      metadata.className = "archive-project-meta";
      const tagsForDetail = header.querySelector(".tags");
      const descriptionForDetail = tagsForDetail?.previousElementSibling;
      const role = header.querySelector(".project-role");
      for (const node of [tagsForDetail, descriptionForDetail, role]) {
        if (node) metadata.append(node);
      }
      header.replaceChildren();
      bodyInner.append(metadata);

      const summary = document.createElement("div");
      summary.className = "archive-card-copy";
      const cardTitle = document.createElement("h2");
      cardTitle.textContent = name;
      const line = document.createElement("p");
      line.textContent = description;
      const tags = document.createElement("div");
      tags.className = "tags";
      const year = [...(tagsForDetail?.children || [])].find(tag => /^\d{4}$/.test(tag.textContent.trim()))?.textContent.trim();
      for (const category of year ? [year, ...categories] : categories) {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = category;
        tags.append(tag);
      }
      summary.append(cardTitle, line, tags);
      header.append(summary);
    }
    while (header.nextSibling) bodyInner.append(header.nextSibling);
    bodyInner.append(close);
    body.append(bodyInner);
    detail.append(body);

    const preview = document.createElement("figure");
    preview.className = "work-folder-preview";
    const cover = new Image();
    cover.src = "assets/images/works/" + project.dataset.cover;
    cover.alt = title + " · 项目封面";
    cover.loading = "lazy";
    preview.append(cover);
    header.prepend(preview);
    const action = document.createElement('span');
    action.className = 'work-folder-action';
    action.setAttribute('aria-hidden', 'true');
    header.append(action);

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "work-folder-trigger";
    trigger.setAttribute("aria-controls", body.id);
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-label", `展开作品：${title}`);
    header.append(trigger);
    header.querySelector(".work-folder-preview")?.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      trigger.click();
    });

    project.classList.add("is-folder");
    body.hidden = true;

    project.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse") lookAt(project);
    });
    project.addEventListener("pointerleave", () => lookAt(null));
    trigger.addEventListener("focus", () => lookAt(project));
    trigger.addEventListener("blur", () => lookAt(null));
    project._folder = { body, trigger, action, title, heading };
  });

  const setProjectExpanded = (project, expand, options = {}) => {
    const entry = project._folder;
    if (!entry) return;
    if (expand) {
      projects.forEach((other) => {
        if (other !== project && other.classList.contains("is-selected")) {
          setProjectExpanded(other, false, { immediate: options.immediate, updateHash: false });
        }
      });
    }
    project.classList.toggle("is-selected", expand);
    entry.trigger.setAttribute("aria-expanded", String(expand));
    entry.trigger.setAttribute("aria-label", `${expand ? "收起" : "展开"}作品：${entry.title}`);
    animatePanel(entry.body, expand, options.immediate);

    if (options.updateHash !== false) {
      const target = expand ? `#${project.id}` : `${window.location.pathname}${window.location.search}`;
      history.replaceState(null, "", target);
    }
    if (expand && options.scroll) {
      entry.heading.focus({ preventScroll: true });
      detail.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    }
  };

  projects.forEach((project) => {
    project._folder?.trigger.addEventListener("click", () => {
      const willExpand = !project.classList.contains("is-selected");
      setProjectExpanded(project, willExpand, { scroll: willExpand });
    });
  });

  document.querySelector('[data-filter-group="works"]')?.addEventListener("filterchange", () => {
    updateLayout();
    queueMicrotask(() => projects.forEach((project) => {
      if (project.hidden && project.classList.contains("is-selected")) {
        setProjectExpanded(project, false, { updateHash: false });
      }
    }));
  });

  const collapseButton = document.querySelector("[data-collapse-works]");
  collapseButton?.addEventListener("click", () => {
    projects.forEach((project) => setProjectExpanded(project, false, { updateHash: false }));
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    archive.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
  });

  const openFromHash = (immediate = false) => {
    if (!window.location.hash) return;
    const target = document.getElementById(window.location.hash.slice(1));
    const project = target?.closest(".work-showcase");
    if (project) {
      if (project.hidden) {
        const group = document.querySelector('[data-filter-group="works"]');
        group.querySelector('[data-filter="all"]').click();
        history.replaceState(null, "", "#" + project.id);
      }
      setProjectExpanded(project, true, { immediate, updateHash: false });
    }
  };

  window.addEventListener("hashchange", () => openFromHash(false));
  openFromHash(true);
  archive.classList.add("is-folder-ready");
})();

mountImageLightbox(".work-folder-body:not(#community-operations-practice-detail) img, .product-case img", "zoom-image");




(() => {
  const cards = Array.from(document.querySelectorAll(".practice-card"));
  const filters = document.querySelector('[data-filter-group="practice"]');
  if (!cards.length || !filters) return;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let active;

  function close(returnFocus = false) {
    if (!active) return;
    const {card, panel} = active;
    active = undefined;
    panel.querySelectorAll("video").forEach(video => video.pause());
    panel.hidden = true;
    card.setAttribute("aria-expanded", "false");
    if (returnFocus) card.focus();
  }

  function open(card, scroll = false) {
    const panel = document.getElementById(card.id + "-practice-detail");
    if (!panel || active?.card === card) return;
    close();
    active = {card, panel};
    panel.hidden = false;
    card.setAttribute("aria-expanded", "true");
    if (scroll) {
      panel.querySelector("h2")?.focus({preventScroll: true});
      panel.scrollIntoView({behavior: motion.matches ? "auto" : "smooth", block: "start"});
    }
  }

  function clearHash() {
    history.replaceState(null, "", location.pathname + location.search);
  }

  for (const card of cards) {
    const panel = document.getElementById(card.id + "-practice-detail");
    if (!panel) continue;
    card.setAttribute("aria-controls", panel.id);
    card.setAttribute("aria-expanded", "false");
    panel.querySelector("h2")?.setAttribute("tabindex", "-1");
    panel.querySelector("[data-practice-close]").onclick = () => {
      close(true);
      clearHash();
    };
    card.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (active?.card === card) {
        close(true);
        clearHash();
      } else {
        history.replaceState(null, "", "#" + card.id);
        open(card, true);
      }
    });
  }

  function fromHash() {
    const card = cards.find(item => "#" + item.id === location.hash);
    if (!card) { close(); return; }
    if (card.hidden) {
      filters.querySelector('[data-filter="all"]').click();
      history.replaceState(null, "", "#" + card.id);
    }
    open(card);
  }
  filters.addEventListener("filterchange", () => {
    if (active && (active.card.hidden || location.hash !== "#" + active.card.id)) close();
  });
  window.addEventListener("hashchange", fromHash);
  window.addEventListener("popstate", fromHash);
  fromHash();
})();
