'use strict';

const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const header = $('#mast');
const menu = $('.menu');
const links = all('#nav a');
const sections = links.map(link => $(link.hash));
const hero = $('#home');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

function setMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '收起导航' : '展开导航');
}
menu.onclick = event => {
  const opening = !header.classList.contains('open');
  setMenu(opening);
  if (opening && event.detail === 0) links[0].focus();
};
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
function trackSection() {
  header.classList.toggle('solid', scrollY > 48);
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 3;
  const visible = sections.filter(section => section.getBoundingClientRect().top < innerHeight * .35);
  const current = atEnd ? sections.at(-1) : visible.at(-1);
  for (const link of links) {
    if (link.hash === '#' + current?.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', trackSection, { passive: true });
window.addEventListener('resize', trackSection);
trackSection();

const scenes = all('.scene');
const thumbnails = all('.thumbnails button');
let currentSlide = 0;
function showScene(index) {
  index = (index + scenes.length) % scenes.length;
  if (currentSlide === index) return;
  currentSlide = index;
  scenes.forEach((scene, i) => {
    scene.classList.toggle('active', i === index);
    scene.classList.toggle('arriving', i === index);
    thumbnails[i].setAttribute('aria-pressed', String(i === index));
  });
  $('#number').textContent = String(index + 1).padStart(2, '0');
  $('.track i').style.transform = 'translateX(' + index * 100 + '%)';
  $('#scene-name').textContent = thumbnails[index].getAttribute('aria-label');
  updateWater();
}
$('.next').onclick = () => showScene(currentSlide + 1);
$('.previous').onclick = () => showScene(currentSlide - 1);
thumbnails.forEach((button, i) => button.onclick = () => showScene(i));
hero.addEventListener('keydown', event => {
  if (!event.target.closest('.slides, .thumbnails')) return;
  if (event.key === 'ArrowLeft') showScene(currentSlide - 1);
  if (event.key === 'ArrowRight') showScene(currentSlide + 1);
});
let startTouch;
hero.addEventListener('touchstart', event => {
  startTouch = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
hero.addEventListener('touchend', event => {
  if (!startTouch) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - startTouch.clientX;
  const dy = touch.clientY - startTouch.clientY;
  if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.4)) showScene(currentSlide + (dx < 0 ? 1 : -1));
  startTouch = null;
}, { passive: true });

// Refract only the reflected portion of the cover, leaving the skyline fixed.
const canvas = $('#reflection');
const water = $('#water');
const ctx = canvas.getContext('2d');
const texture = document.createElement('canvas');
let waterVisible = false;
let frame;
let lastFrame = 0;
function drawWater(now) {
  frame = requestAnimationFrame(drawWater);
  if (now - lastFrame < 40) return;
  lastFrame = now;
  const t = now / 1000;
  const { width, height } = canvas;
  for (let row = 0; row < height; row += 2) {
    const depth = row / height;
    const swell = Math.sin(depth * 24 - t * 1.1) + .4 * Math.sin(depth * 63 + t);
    const shift = Math.sin(depth * 53 + 1.7 * t) * (2 + depth * 3) + swell * 3;
    ctx.drawImage(texture, 12 + shift, 5 + row + swell * 2, width, 2, 0, row, width, 2);
  }
}
function updateWater() {
  cancelAnimationFrame(frame);
  const running = waterVisible && !document.hidden && currentSlide === 0 &&
    !reduceMotion.matches && !document.querySelector('dialog[open]') && water.naturalWidth > 0;
  hero.classList.toggle('moving', running);
  canvas.hidden = !running;
  if (!running || !ctx) return;
  const width = Math.min(1600, Math.round(canvas.clientWidth * devicePixelRatio));
  const height = Math.min(420, Math.round(canvas.clientHeight * devicePixelRatio));
  if (!width || !height) return;
  canvas.width = width;
  canvas.height = height;
  texture.width = width + 24;
  texture.height = height + 10;
  const fullHeight = height * hero.clientHeight / canvas.clientHeight;
  texture.getContext('2d').drawImage(water, 0, height - fullHeight + 5, width + 24, fullHeight);
  frame = requestAnimationFrame(drawWater);
}
new IntersectionObserver(entries => {
  waterVisible = entries[0].isIntersecting;
  updateWater();
}).observe(hero);
water.addEventListener('load', updateWater);
window.addEventListener('resize', updateWater);
document.addEventListener('visibilitychange', updateWater);
reduceMotion.addEventListener('change', updateWater);

const planList = $('.plan-list');
const planImage = $('#plan-image');
let selected;
function planLabel(plan) {
  const floor = plan.code === 'D' ? ' · ' + plan.floor : '';
  return plan.name + ' · ' + plan.area + ' ㎡' + floor;
}

function selectPlan(plan) {
  selected = plan;
  for (const button of planList.children) {
    button.setAttribute('aria-pressed', String(button.dataset.id === plan.id));
  }
  planImage.src = 'media/plans/' + plan.id + '.jpg';
  planImage.alt = planLabel(plan) + ' 平面图';
  $('#plan-name').textContent = plan.code + ' 户型 · ' + plan.type;
  $('#area').textContent = plan.area;
  $('#floor').textContent = plan.building + '　' + plan.floor;
  $('#notes').textContent = plan.notes.join('');
  planImage.getAnimations().forEach(animation => animation.cancel());
  planImage.animate([{opacity: .35}, {opacity: 1}], {duration: reduceMotion.matches ? 100 : 350});
}
const filters = all('[data-rooms]');
function showPlans(rooms) {
  const visible = plans.filter(plan => rooms === 0 || plan.rooms === rooms);
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(Number(filter.dataset.rooms) === rooms)));
  planList.replaceChildren();
  for (const plan of visible) {
    const button = document.createElement('button');
    button.dataset.id = plan.id;
    button.setAttribute('aria-label', planLabel(plan));
    const code = document.createElement('strong');
    code.textContent = plan.code;
    const label = document.createElement('span');
    label.textContent = plan.area + ' ㎡';
    button.append(code, label);
    if (plan.code === 'D') {
      const floor = document.createElement('span');
      floor.textContent = plan.floor;
      button.append(floor);
    }
    button.onclick = () => selectPlan(plan);
    planList.append(button);
  }
  selectPlan(visible.includes(selected) ? selected : visible[0]);
}
filters.forEach(filter => filter.onclick = () => showPlans(Number(filter.dataset.rooms)));
showPlans(0);

const viewer = $('#viewer');
const photo = $('#expanded');
const video = $('video');
const viewport = $('.viewport');
const scaleButton = $('#scale');
const visit = $('#visit');
const officeName = $('#office-name').textContent;
$('.destination span').textContent = officeName;
const destination = '80.272248,41.165411,' + encodeURIComponent(officeName);
for (const link of all('.directions')) {
  link.href = 'https://uri.amap.com/navigation?to=' + destination + '&mode=car&coordinate=gaode&callnative=1';
}

function openDialog(dialog) {
  setMenu(false);
  dialog.showModal();
  updateWater();
}
for (const dialog of [visit, viewer]) {
  dialog.querySelector('.dismiss').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', updateWater);
}
viewer.addEventListener('close', () => {
  video.pause();
  if (video.readyState) video.currentTime = 0;
  viewport.classList.remove('zoomed');
});
function openMedia(title, src) {
  $('#caption').textContent = title;
  viewer.setAttribute('aria-label', title);
  photo.hidden = scaleButton.hidden = !src;
  video.hidden = Boolean(src);
  if (src) {
    photo.src = src;
    photo.alt = title;
    scaleButton.textContent = '放大';
  }
  openDialog(viewer);
  viewport.scrollTo(0, 0);
  if (!src) video.play().catch(() => {
    if (video.error) $('#caption').textContent = '影片加载失败，请关闭后重试';
  });
}
function toggleZoom() {
  if (!photo.naturalWidth) return;
  const zoomed = viewport.classList.toggle('zoomed');
  scaleButton.textContent = zoomed ? '适应窗口' : '放大';
  const fitWidth = Math.min(viewport.clientWidth, viewport.clientHeight * photo.naturalWidth / photo.naturalHeight);
  const width = Math.max(photo.naturalWidth, fitWidth * 1.8);
  photo.style.setProperty('--zoom-width', width + 'px');
  viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
  viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
}
photo.onclick = scaleButton.onclick = toggleZoom;
$('.drawing').onclick = () => openMedia(planLabel(selected), planImage.src);
$('.map').onclick = () => openMedia('金桥·幸福里区位示意图', 'media/region.jpg');
$('#owners').onclick = () => openMedia('老业主福利 · 活动详情请咨询营销中心', 'media/owners.jpg');
all('[data-film]').forEach(button => button.onclick = () => openMedia('航拍幸福公园'));

function arrangeVisit(plan) {
  $('#interest').textContent = plan ? planLabel(plan) + '　' + plan.building : '';
  $('#feedback').textContent = '';
  openDialog(visit);
}
all('[data-visit]').forEach(button => button.onclick = () => arrangeVisit());
$('#ask').onclick = () => arrangeVisit(selected);
$('.duplicate').onclick = async event => {
  try {
    await navigator.clipboard.writeText(event.currentTarget.dataset.copy);
    $('#feedback').textContent = '电话已复制';
  } catch {
    $('#feedback').textContent = '请长按上方号码复制，或直接拨打';
  }
};
