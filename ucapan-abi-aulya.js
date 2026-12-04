"use strict";

(() => {
  const form = document.getElementById("wishes-form");
  const list = document.getElementById("wishes-list");
  const listStatus = document.getElementById("wishes-list-status");
  const formStatus = document.getElementById("wishes-form-status");
  const retry = document.getElementById("wishes-retry");
  const submit = form.querySelector('button[type="submit"]');
  const endpoint = form.dataset.endpoint;
  const guest = document.getElementById("rsvp-name").value;
  form.elements.name.value = guest;

  let after = 0;
  let loaded = false;
  let reading = false;
  let refreshAfterWrite = false;
  let draft;
  let refreshTimer;

  async function loadWishes() {
    if (reading) return;
    reading = true;
    clearTimeout(refreshTimer);
    if (!loaded) listStatus.textContent = "Memuat ucapan…";
    retry.hidden = true;
    try {
      let more;
      do {
        const response = await fetch(`${endpoint}?after=${after}`, { signal: AbortSignal.timeout(8000) });
        if (!response.ok) throw new Error("Gagal memuat ucapan");
        const page = await response.json();
        const items = document.createDocumentFragment();
        for (const wish of page.wishes) {
          const item = document.createElement("li");
          const name = document.createElement("strong");
          const message = document.createElement("p");
          name.textContent = wish.name;
          message.textContent = wish.message;
          item.append(name, message);
          items.append(item);
          after = wish.id;
        }
        list.append(items);
        more = page.more;
      } while (more);
      loaded = true;
      listStatus.textContent = after ? "" : "Belum ada ucapan. Tulis ucapan pertama untuk Abi & Aulya.";
    } catch {
      listStatus.textContent = "Ucapan belum bisa dimuat. Coba lagi sebentar.";
      retry.hidden = false;
    } finally {
      reading = false;
      if (refreshAfterWrite) {
        refreshAfterWrite = false;
        loadWishes();
      } else if (!document.hidden) {
        refreshTimer = setTimeout(loadWishes, 6000);
      }
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    const name = form.elements.name.value.trim();
    const message = form.elements.message.value.trim();
    if (!name || !message) {
      formStatus.textContent = "Isi nama dan ucapan dulu, ya.";
      return;
    }
    if (draft?.name !== name || draft?.message !== message) {
      draft = { name, message, submission: crypto.randomUUID(), website: form.elements.website.value };
    }
    submit.disabled = true;
    form.elements.name.readOnly = form.elements.message.readOnly = true;
    formStatus.textContent = "Mengirim ucapan…";
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
        signal: AbortSignal.timeout(8000)
      });
      if (response.status === 429) {
        formStatus.textContent = "Terlalu banyak ucapan masuk. Coba lagi sebentar.";
        return;
      }
      if (!response.ok) throw new Error("Gagal mengirim ucapan");
      form.elements.message.value = "";
      draft = undefined;
      formStatus.textContent = "Terima kasih, ucapan Anda sudah terkirim.";
      if (reading) refreshAfterWrite = true;
      else loadWishes();
    } catch {
      formStatus.textContent = "Ucapan belum bisa dikonfirmasi. Coba kirim lagi.";
    } finally {
      form.elements.name.readOnly = form.elements.message.readOnly = false;
      submit.disabled = false;
    }
  });

  retry.addEventListener("click", loadWishes);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearTimeout(refreshTimer);
    else if (loaded) loadWishes();
  });
  document.getElementById("btn-open-invitation").addEventListener("click", loadWishes, { once: true });
})();
