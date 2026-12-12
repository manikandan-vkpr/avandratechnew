export function scrollToSection(sectionId, instant = false) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const headerOffset = 80;
  const elementTop = target.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = Math.max(0, elementTop - headerOffset);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.scrollTo({
    top: offsetPosition,
    behavior: instant || prefersReducedMotion ? 'instant' : 'smooth',
  });
}
