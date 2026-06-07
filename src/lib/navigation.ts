export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  const header = document.querySelector<HTMLElement>(".asb-nav");
  const offset = header?.offsetHeight ?? 70;
  if (el) window.scrollTo({ top: el.offsetTop - offset, behavior: "smooth" });
};
