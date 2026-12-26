export function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

export function link(label, href, className) {
  const anchor = element('a', className, label);
  anchor.href = href;
  return anchor;
}

export function externalLink(label, href, className) {
  const anchor = link(label, href, className);
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}

export function action(label, className) {
  const button = element('button', className, label);
  button.type = 'button';
  return button;
}
