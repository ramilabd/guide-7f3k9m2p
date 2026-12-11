(async function () {
  const link = document.getElementById("json-download");
  const status = document.getElementById("file-status");
  if (!link || !status) return;
  try {
    const response = await fetch(link.href, { method: "HEAD", cache: "no-store" });
    if (response.ok) {
      link.hidden = false;
      status.textContent = "Актуальный файл доступен для скачивания.";
    } else {
      status.textContent = "Файл пока не опубликован.";
    }
  } catch (_) {
    status.textContent = "Не удалось проверить наличие файла. Попробуйте обновить страницу.";
  }
})();