"use strict";
(function () {
  const cfg = window.undanganAbiAulya;
  if (!cfg) return;

  const MONTHS_ID = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  const DAYS_ID = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const el = $("toast-banner");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2500);
  }

  function formatDateFull(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "Minggu, 27 Desember 2026";
    return `${DAYS_ID[d.getDay()]}, ${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`;
  }

  function formatDateCompact(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "Tanggal menyusul";
    return `${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`;
  }

  function toGCal(iso) {
    const d = new Date(iso);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}T${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}Z`;
  }

  // 1. Nama Tamu dari ?to=Nama-Tamu (mendukung slug bersih dari tamu-abi-aulya.js maupun teks bebas)
  const params = new URLSearchParams(window.location.search);
  const rawGuest = (params.get("to") || params.get("u") || "").trim().slice(0, 120);
  if (rawGuest) {
    const guestMap = window.tamuAbiAulya || {};
    const displayGuest =
      guestMap[rawGuest.toLowerCase()] ||
      (rawGuest.includes(" ") ? rawGuest : rawGuest.replace(/-/g, " "));
    $("guest-name").textContent = displayGuest;
    $("rsvp-name").value = displayGuest;
  }

  // 2. Partikel Kelopak Melati & Embun Emas
  function spawnParticles() {
    const layer = $("floating-particles-layer");
    if (!layer) return;
    layer.innerHTML = "";
    for (let i = 0; i < 20; i++) {
      const node = document.createElement("div");
      node.className = "floating-petal";
      const size = 8 + (i % 4) * 3;
      node.style.left = `${6 + ((i * 17) % 88)}%`;
      node.style.setProperty("--p-dur", `${10 + (i % 5) * 2.4}s`);
      node.style.setProperty("--p-delay", `${-(i * 1.3)}s`);
      node.style.setProperty("--p-dx", `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 7)}px`);
      node.style.setProperty("--p-op", (0.30 + (i % 3) * 0.11).toFixed(2));
      node.innerHTML = i % 3 === 0
        ? `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="#d9c79c"><circle cx="12" cy="12" r="5"/></svg>`
        : `<svg width="${size + 4}" height="${size + 4}" viewBox="0 0 24 24" fill="#f9f5ea"><path d="M12 2C14.5 6.5 14.5 11.5 12 16C9.5 11.5 9.5 6.5 12 2Z"/></svg>`;
      layer.appendChild(node);
    }
    for (let i = 0; i < 12; i++) {
      const petal = document.createElement("span");
      const angle = i * Math.PI / 6;
      const distance = 64 + (i % 3) * 47;
      petal.className = "opening-petal";
      petal.style.setProperty("--petal-x", `${Math.round(Math.cos(angle) * distance)}px`);
      petal.style.setProperty("--petal-y", `${Math.round(Math.sin(angle) * distance - 80)}px`);
      petal.style.setProperty("--petal-turn", `${i * 35}deg`);
      layer.appendChild(petal);
    }
  }

  // 3. Hydrate Tanggal, Mempelai, Keluarga, Acara, Tanda Kasih
  function hydrate() {
    const mainDate = new Date(cfg.weddingDate);
    document.querySelectorAll("[data-wedding-date]").forEach((el) => {
      el.textContent = formatDateFull(cfg.weddingDate);
    });
    document.querySelectorAll("[data-wedding-date-compact]").forEach((el) => {
      el.textContent = formatDateCompact(cfg.weddingDate);
    });

    if (!Number.isNaN(mainDate.getTime())) {
      $("medallion-day").textContent = String(mainDate.getDate()).padStart(2, "0");
      $("medallion-month").textContent = MONTHS_ID[mainDate.getMonth()];
      $("medallion-year").textContent = String(mainDate.getFullYear());
      $("btn-google-cal").href =
        `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(cfg.calendarTitle)}` +
        `&dates=${toGCal(cfg.weddingDate)}/${toGCal(cfg.weddingEndDate || cfg.weddingDate)}` +
        `&location=${encodeURIComponent(cfg.calendarLocation)}`;
      renderCalendar(mainDate);
    }

    // Mempelai (Pria dulu, lalu Wanita)
    $("groom-short").textContent = cfg.groom.shortName;
    $("groom-full").textContent = cfg.groom.fullName;
    $("groom-role-label").textContent = cfg.groom.roleLabel;
    $("groom-parents").textContent = cfg.groom.parents;
    $("groom-photo").src = cfg.groom.photo;

    $("bride-short").textContent = cfg.bride.shortName;
    $("bride-full").textContent = cfg.bride.fullName;
    $("bride-role-label").textContent = cfg.bride.roleLabel;
    $("bride-parents").textContent = cfg.bride.parents;
    $("bride-photo").src = cfg.bride.photo;

    // Keluarga
    const renderFam = (id, list) => {
      const ul = $(id);
      ul.innerHTML = "";
      list.forEach((line) => {
        const li = document.createElement("li");
        li.textContent = line;
        ul.appendChild(li);
      });
    };
    renderFam("groom-family", cfg.groom.family || []);
    renderFam("bride-family", cfg.bride.family || []);

    // Acara (Ngunduh Mantu pertama)
    const stack = $("events-stack");
    stack.innerHTML = "";
    cfg.events.forEach((ev, idx) => {
      const card = document.createElement("article");
      card.className = `event-card${ev.featured ? " featured" : ""}`;
      card.setAttribute("data-anim", ev.featured ? "zoom" : idx % 2 === 1 ? "left" : "right");
      card.style.setProperty("--d", `${80 + idx * 90}ms`);
      card.innerHTML = `
        <h3 class="event-badge">${ev.title}</h3>
        <p class="event-date">${formatDateFull(ev.start)}</p>
        <div class="event-time"></div>
        <p class="event-venue">${ev.venue}</p>
        <p class="event-address">${ev.address}</p>
        <a class="btn-map" href="${ev.map}" target="_blank" rel="noopener noreferrer">Lihat Lokasi</a>
      `;
      const timing = card.querySelector(".event-time");
      if (ev.sessions?.length) {
        const schedule = document.createElement("dl");
        schedule.className = "event-sessions";
        for (const session of ev.sessions) {
          const label = document.createElement("dt");
          label.textContent = session.label;
          const hours = document.createElement("dd");
          hours.textContent = session.timeLabel;
          schedule.append(label, hours);
        }
        timing.appendChild(schedule);
      } else {
        timing.textContent = ev.timeLabel;
      }
      stack.appendChild(card);
    });
    if (cfg.events[0]?.venue) {
      $("hero-venue-short").textContent = `${cfg.events[0].venue} · Tangerang Selatan`;
    }

    // Tanda Kasih
    $("bni-number").textContent = cfg.bni.number;
    $("bni-holder").textContent = cfg.bni.name;
    $("dana-number").textContent = cfg.dana.number;
    $("dana-holder").textContent = cfg.dana.name;
    $("gift-recipient").textContent = `Penerima: ${cfg.gift.name}`;
    $("gift-address").textContent = cfg.gift.address;
    $("gift-phone").textContent = `Telp/WA: ${cfg.gift.phone}`;
  }

  function renderCalendar(target) {
    const year = target.getFullYear();
    const month = target.getMonth();
    const dayMark = target.getDate();
    $("calendar-month-title").textContent = MONTHS_ID[month];
    $("calendar-year-title").textContent = String(year);

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const grid = $("calendar-days");
    grid.innerHTML = "";

    for (let i = 0; i < firstDay; i++) {
      grid.appendChild(document.createElement("div"));
    }
    for (let d = 1; d <= totalDays; d++) {
      const cell = document.createElement("div");
      cell.className = `calendar-day${d === dayMark ? " is-wedding-day" : ""}`;
      cell.textContent = String(d);
      grid.appendChild(cell);
    }
  }

  // 4. Countdown
  function startCountdown() {
    const target = Date.parse(cfg.weddingDate);
    if (!Number.isFinite(target)) return;
    function tick() {
      const diff = Math.floor((target - Date.now()) / 1000);
      if (diff <= 0) {
        $("countdown-status").textContent = "Alhamdulillah, hari bahagia telah tiba.";
        $("countdown-status").hidden = false;
        return;
      }
      $("days").textContent = String(Math.floor(diff / 86400)).padStart(2, "0");
      $("hours").textContent = String(Math.floor((diff % 86400) / 3600)).padStart(2, "0");
      $("minutes").textContent = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
      $("seconds").textContent = String(diff % 60).padStart(2, "0");
    }
    tick();
    setInterval(tick, 1000);
  }

  // 5. Tabs Tanda Kasih & Tombol Salin
  document.querySelectorAll(".gift-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".gift-tab").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".gift-pane").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      $(btn.dataset.tab).classList.add("active");
    });
  });

  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const key = btn.dataset.copyTarget;
      const value = key === "bni" ? cfg.bni.number : key === "dana" ? cfg.dana.number : cfg.gift.address;
      try {
        await navigator.clipboard.writeText(value);
        showToast(key === "gift" ? "Alamat berhasil disalin" : "Nomor berhasil disalin");
      } catch {
        showToast(`Salin manual: ${value}`);
      }
    });
  });

  // 6. RSVP melalui WhatsApp
  const attendanceEl = $("rsvp-attendance");
  const eventBox = $("rsvp-event");
  const countWrap = $("rsvp-count-wrap");
  const countInput = $("rsvp-count");

  function syncAttendanceUI() {
    const hadir = attendanceEl.value === "Hadir";
    eventBox.hidden = !hadir;
    countWrap.hidden = !hadir;
  }
  attendanceEl.addEventListener("change", syncAttendanceUI);
  syncAttendanceUI();

  $("qty-minus").addEventListener("click", () => {
    countInput.value = String(Math.max(Number(countInput.min), Number(countInput.value) - 1));
  });
  $("qty-plus").addEventListener("click", () => {
    countInput.value = String(Math.min(Number(countInput.max), Number(countInput.value) + 1));
  });

  $("rsvp-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("rsvp-name").value.trim();
    if (!name) return;
    const attendance = attendanceEl.value;
    const chosenEvents = Array.from(eventBox.querySelectorAll("input:checked")).map((i) => i.value);
    const count = Math.max(Number(countInput.min), Math.min(Number(countInput.max), Number(countInput.value) || 1));
    const phone = cfg.rsvpWhatsApp;
    if (!/^\d{8,15}$/.test(phone)) {
      showToast("Nomor WhatsApp konfirmasi belum tersedia.");
      return;
    }

    if (attendance === "Hadir" && chosenEvents.length === 0) {
      showToast("Pilih minimal satu acara yang dihadiri");
      return;
    }

    const message = [
      "RSVP Pernikahan Abi & Aulya",
      `Nama: ${name}`,
      `Konfirmasi: ${attendance}`
    ];
    if (attendance === "Hadir") {
      message.push(`Acara: ${chosenEvents.join(", ")}`, `Jumlah tamu: ${count} orang`);
    }
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message.join("\n"))}`, "_blank", "noopener");
  });

  // 7. Galeri & Lightbox
  let lbIdx = 0;
  function renderGallery() {
    const grid = $("gallery-grid");
    grid.innerHTML = "";
    if (cfg.gallery[0]?.src) $("hero-photo").src = cfg.gallery[0].src;
    cfg.gallery.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-card";
      btn.setAttribute("data-anim", idx === 0 ? "unveil" : idx % 2 === 1 ? "left" : "right");
      btn.style.setProperty("--d", `${80 + idx * 80}ms`);
      btn.innerHTML = `<img src="${item.src}" alt="${item.caption}" loading="lazy">`;
      btn.addEventListener("click", () => {
        lbIdx = idx;
        updateLightbox();
        $("lightbox-overlay").classList.add("open");
      });
      grid.appendChild(btn);
    });
  }

  function updateLightbox() {
    const item = cfg.gallery[lbIdx];
    if (!item) return;
    $("lightbox-img").src = item.src;
    $("lightbox-img").alt = item.caption;
    $("lightbox-caption").textContent = `${item.caption} (${lbIdx + 1}/${cfg.gallery.length})`;
  }

  $("lightbox-close").addEventListener("click", () => $("lightbox-overlay").classList.remove("open"));
  $("lightbox-prev").addEventListener("click", () => {
    lbIdx = (lbIdx - 1 + cfg.gallery.length) % cfg.gallery.length;
    updateLightbox();
  });
  $("lightbox-next").addEventListener("click", () => {
    lbIdx = (lbIdx + 1) % cfg.gallery.length;
    updateLightbox();
  });
  $("lightbox-overlay").addEventListener("click", (e) => {
    if (e.target === $("lightbox-overlay")) $("lightbox-overlay").classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (!$("lightbox-overlay").classList.contains("open")) return;
    if (e.key === "Escape") $("lightbox-overlay").classList.remove("open");
    if (e.key === "ArrowLeft") $("lightbox-prev").click();
    if (e.key === "ArrowRight") $("lightbox-next").click();
  });

  // 8. Cover Gate, Music Player, Scroll Choreography, Quick Nav Drawer & Auto-Scroll
  function initControls() {
    const gate = $("cover-gate");
    const openButton = $("btn-open-invitation");
    const scroller = $("invitation-scroll");
    const heroSection = $("opening");
    const heroPanel = heroSection.querySelector(".hero-arch-wrap");
    let lastHeroScroll = 0;
    let heroPhotoReady = false;
    let heroScrollIntent = false;
    let heroPhotoTimer;
    const particles = $("floating-particles-layer");
    const musicFab = $("music-fab");
    const musicPlayer = $("music-player");
    const menuFab = $("menu-fab");
    const autoFab = $("autoscroll-fab");
    const drawer = $("nav-drawer");

    gate.querySelectorAll("[data-anim]").forEach((el, index) => {
      el.style.setProperty("--d", `${180 + index * 280}ms`);
    });
    setTimeout(() => {
      gate.classList.add("cover-ready");
      gate.querySelectorAll("[data-anim]").forEach((el) => el.classList.add("in-view"));
    }, 60);

    let musicEnabled = true;
    function updateMusicButton() {
      const playing = !musicPlayer.paused && !musicPlayer.error;
      musicFab.setAttribute("aria-pressed", String(playing));
      musicFab.title = playing ? "Jeda musik latar" : "Putar musik latar";
    }

    function playMusic(onFailure = updateMusicButton) {
      musicPlayer.play().catch(onFailure);
    }

    ["play", "pause", "error"].forEach((event) => {
      musicPlayer.addEventListener(event, updateMusicButton);
    });

    const navSections = [
      { id: "opening", label: "Opening & Pembuka" },
      { id: "doa", label: "Doa & Harapan" },
      { id: "tanggal", label: "Menuju Hari Bahagia" },
      { id: "mempelai", label: "Mempelai (Abi & Aulya)" },
      { id: "acara", label: "Rangkaian Acara" },
      { id: "tanda-kasih", label: "Tanda Kasih (BNI & DANA)" },
      { id: "keluarga", label: "Detail Keluarga" },
      { id: "rsvp", label: "Konfirmasi Kehadiran" },
      { id: "ucapan", label: "Ucapan Tamu" },
      { id: "galeri", label: "Galeri" },
      { id: "penutup", label: "Closing" }
    ];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let navigationFrame;

    function scrollToSection(section) {
      cancelAnimationFrame(navigationFrame);
      stopAuto();
      const from = scroller.scrollTop;
      const to = Math.min(
        from + section.getBoundingClientRect().top - scroller.getBoundingClientRect().top,
        scroller.scrollHeight - scroller.clientHeight
      );
      if (reducedMotion.matches || Math.abs(to - from) < 2) {
        scroller.scrollTop = to;
        return;
      }

      const duration = Math.min(1900, 1000 + Math.abs(to - from) * 0.22);
      const startedAt = performance.now();
      function move(now) {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = (1 - Math.cos(Math.PI * progress)) / 2;
        scroller.scrollTop = from + (to - from) * eased;
        if (progress < 1) navigationFrame = requestAnimationFrame(move);
      }
      navigationFrame = requestAnimationFrame(move);
    }

    drawer.innerHTML = "";
    navSections.forEach((sec) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = sec.label;
      btn.addEventListener("click", () => {
        scrollToSection($(sec.id));
        drawer.classList.remove("open");
      });
      drawer.appendChild(btn);
    });

    function initScrollReveal() {
      scroller.querySelectorAll(".page-gold").forEach((el) => {
        el.dataset.anim = "ornament";
      });
      document.querySelectorAll(".ornament-gold, .adat-ornament, .prayer-sprig, .closing-rosette").forEach((el, index) => {
        el.style.setProperty("--drift-offset", `${-(index * 1.7) % 13}s`);
        el.style.setProperty("--drift-duration", `${12 + index % 5 * 2}s`);
      });
      scroller.querySelectorAll("[data-anim]:not(.page-gold)").forEach((el) => {
        let children = [];
        if (el.matches(".section-header, .event-card, .family-card, .closing-card")) {
          children = Array.from(el.children);
        } else if (el.matches(".couple-card")) {
          children = [el.querySelector(".couple-gold"), el.querySelector(".couple-arch-frame"), ...el.querySelectorAll(":scope > p, :scope > h3")];
        } else if (el.matches(".prayer-card")) {
          children = [...el.querySelectorAll(".bismillah, .verse-box > p, .hope-ornament, .prayer-lead"), ...el.querySelectorAll(".prayer-sprig, .prayer-gold")];
        } else if (el.matches(".rsvp-card, .wishes-card")) {
          children = Array.from(el.children);
        }
        children.filter(Boolean).forEach((child, index) => {
          child.style.setProperty("--entry-opacity", getComputedStyle(child).opacity);
          const delay = el.matches(".couple-card")
            ? (index === 0 ? 0 : 200 + (index - 1) * 120)
            : 100 + index * 220;
          child.style.setProperty("--entry-delay", `${delay}ms`);
          child.classList.add("motion-child");
        });
      });
      [".hero-eyebrow", ".hero-names", ".hero-ornament-line", ".hero-date", ".hero-venue-short", ".hero-wax-seal", ".hero-medallion-wrap"].forEach((selector, index) => {
        const el = heroPanel.querySelector(selector);
        el.dataset.heroStep = "";
        el.style.setProperty("--hero-delay", `${120 + index * 220}ms`);
      });
      const targets = scroller.querySelectorAll(".inv-section, [data-anim]");
      if (!("IntersectionObserver" in window)) {
        targets.forEach((el) => el.classList.add("in-view"));
        return () => {};
      }
      const visible = new Set();
      const pending = new Set();
      let revealTimer;
      let revealing = false;
      async function revealNext() {
        revealing = true;
        const next = Array.from(pending).find((el) => visible.has(el));
        if (!next || scroller.inert) {
          revealing = false;
          return;
        }
        pending.delete(next);
        await Promise.all(Array.from(next.querySelectorAll("img")).map((img) => img.decode().catch(() => {})));
        if (visible.has(next) && !scroller.inert) next.classList.add("in-view");
        revealTimer = setTimeout(revealNext, reducedMotion.matches ? 0 : 560);
      }
      const observer = new IntersectionObserver((entries) => {
        entries.sort((a, b) => a.target === b.target ? 0 : a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
        entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
          if (target.matches(".inv-section")) {
            target.classList.toggle("in-view", isIntersecting && !scroller.inert);
          } else if (isIntersecting && intersectionRatio >= 0.08) {
            visible.add(target);
            if (!target.classList.contains("in-view")) pending.add(target);
          } else if (!isIntersecting) {
            visible.delete(target);
            pending.delete(target);
          }
        });
        if (!revealing && pending.size) revealNext();
      }, { root: scroller, rootMargin: "0px 0px -6% 0px", threshold: [0, 0.08] });
      const resetObserver = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) target.classList.remove("in-view");
        });
      }, { root: scroller, rootMargin: "80px 0px", threshold: 0 });
      return () => {
        clearTimeout(revealTimer);
        revealing = false;
        targets.forEach((el) => {
          observer.observe(el);
          if (el.matches("[data-anim]")) resetObserver.observe(el);
        });
        if (pending.size) revealNext();
      };
    }

    const startScrollReveal = initScrollReveal();

    function syncHeroPanel() {
      const visible = heroPhotoReady && heroScrollIntent;
      heroPanel.classList.toggle("scroll-revealed", visible);
      heroPanel.setAttribute("aria-hidden", String(!visible));
    }

    scroller.addEventListener("scroll", () => {
      const top = scroller.scrollTop;
      const delta = top - lastHeroScroll;
      if (Math.abs(delta) < 4 && top > 4) return;
      heroScrollIntent = top > 8 && top < heroSection.offsetHeight && delta > 0;
      syncHeroPanel();
      lastHeroScroll = top;
    }, { passive: true });

    openButton.addEventListener("click", () => {
      lastHeroScroll = 0;
      heroPhotoReady = false;
      heroScrollIntent = false;
      clearTimeout(heroPhotoTimer);
      syncHeroPanel();
      if (musicEnabled) playMusic();
      gate.classList.add("opened");
      particles.classList.add("opening-bloom");
      scroller.classList.add("unlocked");
      scroller.inert = false;
      gate.inert = true;
      startScrollReveal();
      heroPhotoTimer = setTimeout(() => {
        heroPhotoReady = true;
        syncHeroPanel();
      }, reducedMotion.matches ? 0 : 2000);
      [musicFab, menuFab, autoFab].forEach((b) => b.classList.add("visible"));
      musicFab.disabled = false;
      $("opening").focus({ preventScroll: true });
    });

    $("btn-back-top").addEventListener("click", () => {
      clearTimeout(heroPhotoTimer);
      heroPhotoReady = false;
      heroScrollIntent = false;
      syncHeroPanel();
      cancelAnimationFrame(navigationFrame);
      scroller.scrollTop = 0;
      musicPlayer.pause();
      musicPlayer.currentTime = 0;
      if (isAuto) stopAuto();
      gate.classList.remove("opened");
      particles.classList.remove("opening-bloom");
      scroller.classList.remove("unlocked");
      scroller.inert = true;
      gate.inert = false;
      [musicFab, menuFab, autoFab].forEach((b) => b.classList.remove("visible"));
      musicFab.disabled = true;
      drawer.classList.remove("open");
      openButton.focus({ preventScroll: true });
    });

    musicFab.addEventListener("click", () => {
      musicEnabled = musicPlayer.paused;
      if (musicEnabled) {
        playMusic(() => {
          updateMusicButton();
          showToast("Musik belum bisa diputar. Coba ketuk lagi.");
        });
      } else {
        musicPlayer.pause();
      }
    });

    menuFab.addEventListener("click", () => drawer.classList.toggle("open"));

    let autoRaf = null;
    let isAuto = false;
    let autoTop;
    let autoTime;
    function stopAuto() {
      isAuto = false;
      autoFab.classList.remove("active");
      autoFab.setAttribute("aria-pressed", "false");
      if (autoRaf) cancelAnimationFrame(autoRaf);
      autoRaf = null;
    }
    function stepAuto(now) {
      if (!isAuto) return;
      autoTop += Math.min(now - autoTime, 42) * 0.027;
      scroller.scrollTop = autoTop;
      autoTime = now;
      if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2) {
        stopAuto();
        return;
      }
      autoRaf = requestAnimationFrame(stepAuto);
    }
    autoFab.addEventListener("click", () => {
      if (isAuto) stopAuto();
      else {
        cancelAnimationFrame(navigationFrame);
        autoTop = scroller.scrollTop;
        autoTime = performance.now();
        isAuto = true;
        autoFab.classList.add("active");
        autoFab.setAttribute("aria-pressed", "true");
        autoRaf = requestAnimationFrame(stepAuto);
      }
    });
    ["wheel", "touchstart", "pointerdown", "keydown"].forEach((evt) => {
      scroller.addEventListener(evt, () => {
        cancelAnimationFrame(navigationFrame);
        if (isAuto) stopAuto();
      }, { passive: true });
    });
  }

  // Boot
  spawnParticles();
  hydrate();
  renderGallery();
  startCountdown();
  initControls();
})();
