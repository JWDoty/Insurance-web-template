// Initialize accordion behavior after DOM is parsed (script is loaded with defer)
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
  const content = header.nextElementSibling;

  // If the header has the 'active' class on load, expand its content
  if (header.classList.contains('inactive') && content) {
    content.style.maxHeight = content.scrollHeight + 'px';
  }

  header.addEventListener('click', () => {
    if (!content) return;

    // Toggle active class for the header
    header.classList.toggle('active');

    // Expand or collapse the content
    if (content.style.maxHeight) {
      content.style.maxHeight = null; // Collapse
    } else {
      content.style.maxHeight = content.scrollHeight + 'px'; // Expand
    }
  });
});
