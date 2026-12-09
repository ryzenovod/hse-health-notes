(() => {
  const bundle = new URL("../pagefind/", document.currentScript.src);
  let ready;

  function loadSearch() {
    if (ready) return ready;

    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = new URL("pagefind-ui.css", bundle);
    document.head.append(style);

    ready = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = new URL("pagefind-ui.js", bundle);
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        style.remove();
        reject(new Error("Pagefind UI did not load"));
      };
      document.head.append(script);
    }).catch(error => {
      ready = undefined;
      throw error;
    });

    return ready;
  }

  async function mountSearch() {
    const target = document.querySelector("#site-search");
    if (!target || target.dataset.initialized) return;
    target.dataset.initialized = "true";
    target.textContent = "Загружаем поиск…";

    try {
      await loadSearch();
      if (!target.isConnected) return;
      target.replaceChildren();
      new window.PagefindUI({
        element: "#site-search",
        bundlePath: bundle.pathname,
        baseUrl: new URL("../", bundle).pathname,
        showImages: false,
        showSubResults: true,
        translations: {
          placeholder: "Тема, термин или вопрос",
          clear_search: "Очистить",
          load_more: "Ещё результаты",
          search_label: "Поиск по материалам",
          filters_label: "Фильтры",
          zero_results: "По запросу «[SEARCH_TERM]» ничего не найдено",
          many_results: "Результаты по запросу «[SEARCH_TERM]»: [COUNT]",
          one_result: "Один результат по запросу «[SEARCH_TERM]»",
          alt_search: "Результаты по похожему запросу «[DIFFERENT_TERM]»",
          searching: "Ищем «[SEARCH_TERM]»…"
        }
      });
    } catch {
      target.textContent = "Поиск временно недоступен. Перезагрузите страницу или откройте материалы через меню.";
      delete target.dataset.initialized;
    }
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(mountSearch);
  } else {
    document.addEventListener("DOMContentLoaded", mountSearch, { once: true });
  }
})();
