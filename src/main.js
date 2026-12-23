import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const root = document.documentElement;
const $ = (selector) => document.querySelector(selector);

/* Each drawing carries a wide and a tall framing. */
const tall = window.matchMedia('(max-aspect-ratio: 1/1)');
const frameArt = () => {
  for (const svg of document.querySelectorAll('.art')) {
    svg.setAttribute('viewBox', tall.matches ? svg.dataset.tall : svg.dataset.wide);
  }
};
frameArt();
tall.addEventListener('change', frameArt);

/* The header names the person once the opening is gone, and leaves on the details page. */
const showName = () => $('.who').classList.toggle('is-shown', window.scrollY > window.innerHeight * 0.8);
showName();
window.addEventListener('scroll', showName, { passive: true });
new IntersectionObserver(([entry]) => {
  $('.bar').hidden = entry.isIntersecting;
}, { rootMargin: '0px 0px -60% 0px' }).observe($('#details'));

/* The drawn button works too: it plays the journey up to the first project. */
$('#send-button').addEventListener('click', () => {
  if (root.classList.contains('is-moving')) {
    window.scrollTo({ top: window.innerHeight * 0.6 * 5.8, behavior: 'smooth' });
  } else {
    $('.scene-server').scrollIntoView();
  }
});

/* Project windows open the same text that the details page holds. */
const dialog = $('.project');
const works = [...document.querySelectorAll('.work details')];
for (const button of document.querySelectorAll('[data-project]')) {
  button.addEventListener('click', () => {
    const work = works.find((w) => w.querySelector('.work-name').textContent === button.dataset.project);
    const kind = document.createElement('p');
    kind.className = 'work-kind';
    kind.textContent = work.querySelector('.work-kind').textContent;
    $('#project-name').textContent = button.dataset.project;
    $('.project-body').replaceChildren(kind, ...[...work.querySelectorAll('p')].map((p) => p.cloneNode(true)));
    dialog.showModal();
  });
}
dialog.addEventListener('click', (event) => {
  if (event.target === dialog || event.target.closest('.close')) dialog.close();
});

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  root.classList.add('is-moving');

  const LENGTH = 24;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: '.stage',
      start: 'top top',
      end: () => `+=${window.innerHeight * LENGTH * 0.6}`,
      pin: true,
      scrub: 0.6,
    },
  });

  const paint = (color, at, duration = 1.2) => tl.to('.stage', { backgroundColor: color, duration }, at);
  const copyIn = (scene, at) => tl.from(`.scene-${scene} .copy`, { autoAlpha: 0, y: 50, duration: 0.45 }, at);
  const copyOut = (scene, at) => tl.to(`.scene-${scene} .copy`, { autoAlpha: 0, y: -50, duration: 0.4 }, at);
  const show = (id, at) => tl.from(`#art-${id}`, { autoAlpha: 0, duration: 0.01 }, at);
  const hide = (id, at) => tl.to(`#art-${id}`, { autoAlpha: 0, duration: 0.12 }, at);
  const pop = (targets, at, stagger = 0) =>
    tl.from(targets, { scale: 0, transformOrigin: '50% 50%', duration: 0.25, stagger, ease: 'back.out(2)' }, at);

  // 1. Press the button, then dive into it
  tl.from('#pointer', { x: 1330, y: 560, duration: 0.6, ease: 'power2.inOut' }, 0)
    .to('#send-button, #pointer', { y: '+=9', duration: 0.12 }, 0.65)
    .to('#send-button, #pointer', { y: '-=9', duration: 0.12 }, 0.8);
  copyOut('hero', 0.9);
  tl.to('#hero-camera', { scale: 36, svgOrigin: '930 784', duration: 1.5, ease: 'power3.in' }, 0.85);
  paint('#3350f5', 2.2, 0.1);
  hide('hero', 2.35);

  // 2. The server handles it
  show('server', 2.4);
  tl.from('#server-camera', { y: 1300, duration: 1.1, ease: 'power2.out' }, 2.4);
  copyIn('server', 2.9);
  tl.from('.unit', { x: 1100, duration: 0.5, stagger: 0.12, ease: 'power2.out' }, 3);
  gsap.utils.toArray('.upload').forEach((el, i) => {
    const at = 3.8 + i * 0.35;
    tl.set(el, { opacity: 1 }, at)
      .to(el, { x: 1330, y: 350 + i * 145, duration: 0.5, ease: 'power1.inOut' }, at)
      .set(el, { opacity: 0 }, at + 0.5);
  });
  pop('.unit-light', 4.28, 0.35);

  // 3. Along the wire to the inbox
  copyOut('server', 6.1);
  show('inbox', 6.2);
  tl.to('#server-camera', { x: -1300, duration: 1.3, ease: 'power2.inOut' }, 6.2)
    .from('#inbox-camera', { x: 1300, duration: 1.3, ease: 'power2.inOut' }, 6.2)
    .to('#server-camera', { autoAlpha: 0, duration: 0.3 }, 7.1)
    .set('#courier', { opacity: 1 }, 6.25)
    .fromTo('#courier', { x: 1180, y: 830 }, { x: 1120, y: 830, duration: 1.1 }, 6.25)
    .set('#courier', { opacity: 0 }, 7.35);
  paint('#7ccf8a', 6.3, 0.5);
  paint('#ffcf3f', 6.8, 0.5);
  hide('server', 7.5);
  copyIn('inbox', 7.2);
  gsap.utils.toArray('.message').forEach((el, i) => {
    const at = 7.6 + i * 0.3;
    tl.set(el, { opacity: 1 }, at)
      .to(el, { motionPath: { path: `#wire-${i}`, align: `#wire-${i}`, alignOrigin: [0.5, 0.5] }, duration: 0.5, ease: 'power1.in' }, at)
      .set(el, { opacity: 0 }, at + 0.5);
  });
  tl.from('.inbox-row', { autoAlpha: 0, y: -16, duration: 0.2, stagger: 0.3 }, 8.1);
  pop('#reply', 9.7);

  // 4. Down to the database
  copyOut('inbox', 10.6);
  show('database', 10.7);
  tl.to('#inbox-camera', { y: -1500, duration: 1.3, ease: 'power2.inOut' }, 10.7)
    .from('#database-camera', { y: 1500, duration: 1.3, ease: 'power2.inOut' }, 10.7);
  paint('#0f7a4a', 10.8, 1);
  hide('inbox', 12);
  copyIn('database', 11.7);
  pop('.step-tick', 12.1, 0.3);
  tl.from('#record', { y: 330, autoAlpha: 0, duration: 0.25 }, 13.3)
    .to('#record', { y: 545, scale: 0.2, transformOrigin: '50% 50%', duration: 0.4, ease: 'power2.in' }, 13.65)
    .to('#record', { autoAlpha: 0, duration: 0.05 }, 14);
  pop('.new-row', 14.05);

  // 5. Through the database lid to the other projects
  copyOut('database', 14.9);
  tl.to('#database-camera', { scale: 34, svgOrigin: '1120 540', duration: 1.3, ease: 'power3.in' }, 14.9);
  paint('#ff9a6b', 16.05, 0.1);
  hide('database', 16.2);
  copyIn('windows', 16.2);
  tl.from('.windows', { autoAlpha: 0, duration: 0.05 }, 16.25);
  tl.from('.windows li', { scale: 0.2, opacity: 0, duration: 0.4, stagger: 0.07, ease: 'back.out(1.5)' }, 16.25);

  // 6. Back up through every layer
  copyOut('windows', 18.6);
  tl.to('.windows', { y: () => window.innerHeight * 1.1, duration: 0.9, ease: 'power2.in' }, 18.6)
    .to('.windows', { autoAlpha: 0, duration: 0.01 }, 19.5);
  paint('#c9b8ff', 18.8, 0.8);
  show('stack', 19.2);
  copyIn('stack', 19.4);
  tl.from('.layer', { y: -1500, duration: 0.5, stagger: 0.2, ease: 'power2.out' }, 19.2)
    .from('#response', { y: -1200, duration: 0.4, ease: 'power2.out' }, 20.6);

  // 7. The answer reaches the screen
  copyOut('stack', 21.7);
  show('contact', 21.7);
  tl.to('#stack-camera', { y: 1500, duration: 1.2, ease: 'power2.inOut' }, 21.7)
    .from('#contact-camera', { y: -1500, duration: 1.2, ease: 'power2.inOut' }, 21.7);
  paint('#cfe0ff', 21.8, 0.9);
  hide('stack', 22.9);
  copyIn('contact', 22.6);
  pop('#sent-tick', 22.9);
  tl.to({}, { duration: 0.1 }, LENGTH - 0.1);

  return () => root.classList.remove('is-moving');
});

document.fonts?.ready.then(() => ScrollTrigger.refresh());
