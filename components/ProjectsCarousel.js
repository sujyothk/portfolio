import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Art from './Art';
import Layout from './MyLayout';
import projects from '../data/projects';

const COOLDOWN = 900; // ignore input while a slide is still moving

export default function ProjectsCarousel({ ready }) {
  const [{ index, previous, direction }, setSlide] = useState({ index: 0, previous: null, direction: 1 });
  const lastMove = useRef(0);
  const touchStart = useRef(null);

  const move = (getNext, dir) => {
    const now = Date.now();
    if (!ready || now - lastMove.current < COOLDOWN) return;
    setSlide((s) => {
      const next = (getNext(s.index) + projects.length) % projects.length;
      if (next === s.index) return s;
      return { index: next, previous: s.index, direction: dir ?? (next > s.index ? 1 : -1) };
    });
    lastMove.current = now;
  };
  const step = (dir) => move((i) => i + dir, dir);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') step(1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const onWheel = (e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!e.ctrlKey && Math.abs(delta) > 20) step(Math.sign(delta));
  };
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return;
    const delta = touchStart.current - e.changedTouches[0].clientX;
    touchStart.current = null;
    if (Math.abs(delta) > 50) step(Math.sign(delta));
  };

  return (
    <Layout ink={projects[index].ink}>
      <section
        className="carousel"
        aria-label="Projects"
        style={{ backgroundColor: projects[index].color, color: projects[index].ink, '--dir': direction }}
        onWheel={onWheel}
        onTouchStart={(e) => {
          touchStart.current = e.touches.length === 1 ? e.touches[0].clientX : null;
        }}
        onTouchEnd={onTouchEnd}
      >
        {projects.map((project, i) => {
          const active = ready && i === index;
          const state = i === index ? (ready ? 'active' : '') : i === previous ? 'leaving' : '';
          return (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className={`slide ${state} ${previous === null ? 'first' : ''}`}
              style={{ '--bg': project.color, color: project.ink }}
              inert={!active}
            >
              <Art slug={project.slug} active={active} />
              <h2 className="title">{project.title}</h2>
              <p className="tagline">{project.tagline}</p>
            </Link>
          );
        })}

        <div className="dots">
          {projects.map((project, i) => (
            <button
              key={project.slug}
              aria-label={`Show ${project.title}`}
              aria-current={i === index}
              onClick={() => move(() => i)}
            />
          ))}
        </div>
      </section>
    </Layout>
  );
}
