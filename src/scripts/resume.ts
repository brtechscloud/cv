export {};

const languageLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-language]'));

function syncLanguageLinks() {
  languageLinks.forEach(link => {
    const url = new URL(`/${link.dataset.language}/`, location.origin);
    url.search = location.search;
    url.searchParams.delete('role');
    url.hash = location.hash;
    link.href = url.toString();
  });
}

syncLanguageLinks();
window.addEventListener('popstate', syncLanguageLinks);
window.addEventListener('hashchange', syncLanguageLinks);

document
  .querySelectorAll<HTMLButtonElement>('[data-print]')
  .forEach(button => button.addEventListener('click', () => window.print()));
document.querySelectorAll<HTMLElement>('[data-enhanced]').forEach(element => {
  element.hidden = false;
});
