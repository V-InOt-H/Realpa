import nav1 from "../assets/1nav.png";
import nav2 from "../assets/2nav.png";
import nav3 from "../assets/3nav.png";
import { useState, useEffect, useRef } from "react";

type NavDest = "home" | "passes" | "live" | "ticket" | "profile";

interface NavbarProps {
  onNavigate?: (destination: NavDest) => void;
  hideImage?: boolean;
}

const NAV_ITEMS: { id: NavDest; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "passes", label: "Passes" },
  { id: "live", label: "Live" },
  { id: "ticket", label: "Ticket" },
  { id: "profile", label: "Profile" },
];

export default function Navbar({ onNavigate, hideImage }: NavbarProps) {
  const[itemWidth] = 100 / NAV_ITEMS.length;

  const [imageIndex, setImageIndex] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isReducedMotion) {
      setImageIndex(0);
      return;
    }

    timerRef.current = setInterval(() => {
      setImageIndex((i) => (i >= 2 ? 0 : i + 1));
    }, 50);

    return () => {
      if (timerRef.current != null) {
        clearInterval(timerRef.current);
      }
    };
  }, [isReducedMotion]);

  const images = [nav1, nav2, nav3];
  const currentImage = images[imageIndex];

  return (
    <div className="absolute bottom-0 left-0 right-0" style={{ height: 60 }}>
      {!hideImage && (
        <img
          src={currentImage}
          alt="Navigation bar"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          draggable={false}
        />
      )}
      {NAV_ITEMS.map((item, i) => (
        <button
          key={item.id}
          aria-label={item.label}
          onClick={() => onNavigate?.(item.id)}
          className="absolute top-0 h-full p-0 border-0 bg-transparent cursor-pointer"
          style={{ left: `${i * itemWidth}%`, width: `${itemWidth}%` }}
        />
      ))}
    </div>
  );
}