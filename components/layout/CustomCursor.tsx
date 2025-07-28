"use client";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [follower, setFollower] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let animId: number;
    let fx = 0, fy = 0;
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const animate = () => {
        fx += (e.clientX - fx) * 0.12;
        fy += (e.clientY - fy) * 0.12;
        setFollower({ x: fx, y: fy });
        animId = requestAnimationFrame(animate);
      };
      cancelAnimationFrame(animId);
      animate();
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (!visible) return null;
  return (
    <>
      <div className="cursor" style={{ left: pos.x, top: pos.y }} />
      <div className="cursor-follower" style={{ left: follower.x, top: follower.y }} />
    </>
  );
}
