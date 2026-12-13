import navbar from "../navbar.png";

type NavDest = 'home' | 'passes' | 'live' | 'ticket' | 'profile';

interface NavbarProps {
  onNavigate?: (destination: NavDest) => void;
  hideImage?: boolean;
}

const NAV_ITEMS: { id: NavDest; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'passes', label: 'Passes' },
  { id: 'live', label: 'Live' },
  { id: 'ticket', label: 'Ticket' },
  { id: 'profile', label: 'Profile' },
];

export default function Navbar({ onNavigate, hideImage }: NavbarProps) {
  const itemWidth = 100 / NAV_ITEMS.length;

  return (
    <div className="absolute bottom-0 left-0 right-0" style={{ height: 60 }}>
      {!hideImage && (
        <img
          src={navbar}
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