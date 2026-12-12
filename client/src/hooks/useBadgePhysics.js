import { useEffect, useRef, useState } from "react";

const K = 38, DAMP = 3.2, MAX = 65;

export default function useBadgePhysics() {
  const swingRef = useRef(null);
  const reduced = useRef(false);
  const s = useRef({
    angle: 0, vel: 0, dragging: false, pid: null,
    startX: 0, startY: 0, moved: false, grabOffset: 0, lastA: 0, lastT: 0,
  });

  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [hintGone, setHintGone] = useState(false);

  const kick = (v) => { if (!reduced.current) s.current.vel += v * 6; };

  const toggleFlip = () => {
    const next = !flipped;
    setFlipped(next);
    setHintGone(true);
    kick(next ? -9 : 9);
  };

  const pivot = () => {
    const el = swingRef.current;
    const r = el.offsetParent.getBoundingClientRect();
    return { x: r.left + el.offsetLeft + el.offsetWidth / 2, y: r.top + el.offsetTop + 8 };
  };

  const pointerAngle = (e) => {
    const p = pivot();
    return (-Math.atan2(e.clientX - p.x, Math.max(e.clientY - p.y, 20)) * 180) / Math.PI;
  };

  const onPointerDown = (e) => {
    if (e.button !== 0 || e.target.closest("a")) return;
    const st = s.current;
    st.pid = e.pointerId;
    st.startX = e.clientX;
    st.startY = e.clientY;
    st.moved = false;
    st.grabOffset = st.angle - pointerAngle(e);
    st.lastA = st.angle;
    st.lastT = performance.now();
  };

  const onPointerMove = (e) => {
    const st = s.current;
    if (e.pointerId !== st.pid) return;
    if (!st.moved && Math.hypot(e.clientX - st.startX, e.clientY - st.startY) > 6 && !reduced.current) {
      st.moved = true;
      st.dragging = true;
      setDragging(true);
      setHintGone(true);
      try { e.currentTarget.setPointerCapture(st.pid); } catch { /* noop */ }
    }
    if (!st.dragging) return;
    const now = performance.now();
    const a = Math.max(-MAX, Math.min(MAX, pointerAngle(e) + st.grabOffset));
    const dt = Math.max((now - st.lastT) / 1000, 0.001);
    st.vel = st.vel * 0.5 + ((a - st.lastA) / dt) * 0.5;
    st.angle = a;
    st.lastA = a;
    st.lastT = now;
  };

  const release = (e) => {
    const st = s.current;
    if (e.pointerId !== st.pid) return;
    if (!st.moved && e.type === "pointerup") toggleFlip();
    st.dragging = false;
    st.pid = null;
    setDragging(false);
    st.vel = Math.max(-600, Math.min(600, st.vel));
  };

  const onKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  };

  // spring animation loop
  useEffect(() => {
    const swing = swingRef.current;
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) {
      swing.style.transform = "rotate(0deg)";
      return;
    }
    let raf;
    let last = performance.now();
    const t0 = last;
    const landing = setTimeout(() => { s.current.vel -= 45; }, 800);
    const tick = (now) => {
      const st = s.current;
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      if (!st.dragging) {
        const idle = 3 * Math.sin(((now - t0) / 1000) * 0.7);
        const acc = -K * (st.angle - idle) - DAMP * st.vel;
        st.vel += acc * dt;
        st.angle += st.vel * dt;
      }
      swing.style.transform = `rotate(${st.angle.toFixed(3)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(landing);
    };
  }, []);

  return {
    swingRef, flipped, dragging, hintGone,
    flipProps: {
      onPointerDown, onPointerMove, onKeyDown,
      onPointerUp: release, onPointerCancel: release,
    },
  };
}