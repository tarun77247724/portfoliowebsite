// Modal-based contact interactions (copy fields, download vCard)
document.addEventListener("DOMContentLoaded", () => {
  const contactBtn = document.getElementById("contactBtn");
  const toast = document.getElementById("toast");
  const modal = document.getElementById("contactModal");
  const closeModal = document.getElementById("closeModal");
  const closeModal2 = document.getElementById("closeModal2");
  const copyButtons = Array.from(document.querySelectorAll("[data-copy]"));
  const downloadVcardBtn = document.getElementById("downloadVcard");

  const fields = {
    email: document.getElementById("contactEmail")?.textContent.trim() || "",
    phone: document.getElementById("contactPhone")?.textContent.trim() || "",
    name:
      document.getElementById("profile-name")?.textContent.trim() || "Contact",
  };

  function showToast(msg, timeout = 2200) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), timeout);
  }

  function openModal() {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(
      () => modal.querySelector("button, a, [data-copy]")?.focus(),
      30
    );
  }

  function closeModalFn() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    contactBtn?.focus();
  }

  contactBtn?.addEventListener("click", openModal);
  closeModal?.addEventListener("click", closeModalFn);
  closeModal2?.addEventListener("click", closeModalFn);

  // close on escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModalFn();
  });

  // copy handlers
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const what = btn.getAttribute("data-copy");
      const value = fields[what];
      if (!value) return showToast("Nothing to copy");
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${what.charAt(0).toUpperCase() + what.slice(1)} copied`);
      } catch (err) {
        showToast("Unable to access clipboard. Please copy manually.");
      }
    });
  });

  // vCard generator and download
  downloadVcardBtn?.addEventListener("click", () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${fields.name}`,
      `TEL;TYPE=CELL:${fields.phone}`,
      `EMAIL;TYPE=INTERNET:${fields.email}`,
      "END:VCARD",
    ].join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fields.name.replace(/\s+/g, "_")}.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("vCard downloaded");
  });

  // click outside to close modal panel
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModalFn();
  });
});
