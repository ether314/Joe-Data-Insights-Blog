/* Inside the article's frame, swap the "back to article" link for a full-screen one. */
if (window.self !== window.top) {
  const a = document.querySelector('.toc .brand');
  if (a) { a.textContent = 'Full screen ↗'; a.href = location.href.split('#')[0]; a.target = '_blank'; a.rel = 'noopener'; }
}
