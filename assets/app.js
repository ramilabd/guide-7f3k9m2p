(async function () {
  const link = document.getElementById("json-download");
  const status = document.getElementById("file-status");
  if (!link || !status) return;
  try {
    const response = await fetch(link.href, { method: "HEAD", cache: "no-store" });
    if (response.ok) {
      link.hidden = false;
      status.textContent = "Файл доступен для скачивания.";
    } else {
      link.hidden = true;
      status.textContent = "Файл пока недоступен. Попробуйте позже.";
    }
  } catch (_) {
    status.textContent = "Не удалось проверить файл. Если кнопка доступна, попробуйте скачать его.";
  }
})();