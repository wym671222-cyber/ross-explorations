import { element } from './elements.js';
import { isVideoTopic } from './taxonomy.js';

const iframePolicy = [
  "default-src 'none'",
  "script-src 'unsafe-inline'",
  "style-src 'unsafe-inline'",
  'img-src data: blob:',
  'font-src data:',
  'media-src data: blob:',
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

export function renderPreview(entry, placement = 'detail') {
  const media = entry.preview;
  const box = element('div', `preview-frame preview-${media.type} preview-${placement}`);
  if (media.type === 'html') {
    const iframe = element('iframe');
    iframe.title = media.alt;
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.referrerPolicy = 'no-referrer';
    iframe.loading = 'lazy';
    iframe.srcdoc = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${iframePolicy}">${media.document ?? entry.code.text}`;
    box.append(iframe);
  } else if (media.type === 'audio') {
    const audio = element('audio');
    audio.src = `./${media.path}`;
    audio.setAttribute('aria-label', media.alt);
    audio.preload = 'metadata';
    audio.controls = true;
    box.append(audio);
  } else if (media.type === 'image') {
    const image = element('img');
    image.src = `./${media.path}`;
    image.alt = media.alt;
    image.loading = 'lazy';
    box.append(image);
  } else {
    const video = element('video');
    video.src = `./${media.path}`;
    if (media.poster) video.poster = `./${media.poster}`;
    video.setAttribute('aria-label', media.alt);
    video.playsInline = true;
    video.preload = placement === 'card' && media.poster ? 'none' : 'metadata';
    video.controls = true;
    if (placement === 'card') {
      if (media.poster) video.setAttribute('loading', 'lazy');
      if (media.autoplay === false) video.dataset.autoplay = 'off';
      video.defaultMuted = true;
      video.muted = true;
      video.loop = isVideoTopic(entry.category);
    }
    box.append(video);
  }
  return box;
}

const cardObservers = new WeakMap();

export function startCardPreviews(container) {
  cardObservers.get(container)?.disconnect();
  cardObservers.delete(container);
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const videos = container.querySelectorAll('.preview-card video:not([data-autoplay="off"])');
  if (!videos.length) return;
  const started = new WeakSet();
  const pausedOffscreen = new WeakSet();
  const observer = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio, isIntersecting } of entries) {
      if (!target.isConnected) continue;
      if (!isIntersecting && target.loop && target.muted && !target.paused
        && document.fullscreenElement !== target && !target.webkitDisplayingFullscreen) {
        target.pause();
        pausedOffscreen.add(target);
      }
      if (intersectionRatio < 0.65) continue;
      if (!target.loop) observer.unobserve(target);
      const firstStart = !started.has(target) && target.currentTime === 0;
      const shouldResume = pausedOffscreen.delete(target);
      started.add(target);
      if (target.muted && target.paused && (firstStart || shouldResume)) target.play().catch(() => {});
    }
  }, { threshold: [0, 0.65] });
  cardObservers.set(container, observer);
  for (const video of videos) observer.observe(video);
}
