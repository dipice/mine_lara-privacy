document.querySelectorAll(".language-select").forEach((select) => {
  select.addEventListener("change", () => {
    window.location.href = select.value;
  });
});
