// Se carga antes de pintar la página para que no parpadee al abrirla en oscuro
(() => {
  let saved = null
  try {
    saved = localStorage.getItem("theme")
  } catch {}
  const isDark = saved === "dark" || (saved !== "light" && matchMedia("(prefers-color-scheme: dark)").matches)
  document.documentElement.classList.toggle("dark", isDark)
})()
