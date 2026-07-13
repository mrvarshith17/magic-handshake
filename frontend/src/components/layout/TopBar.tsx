import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ReactNode } from "react";

interface TopBarProps {
  title: string;
  showBack?: boolean;
  rightSlot?: ReactNode;
}

export default function TopBar({ title, showBack = false, rightSlot }: TopBarProps) {
  const navigate = useNavigate();
  return (
    <div className="sticky top-0 z-10 flex items-center justify-between bg-surface/95 px-5 pb-3 pt-5 backdrop-blur">
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="-ml-1 flex h-9 w-9 items-center justify-center rounded-full hover:bg-black/5 active:bg-black/10"
          >
            <ChevronLeft size={22} className="text-ink-900" />
          </button>
        )}
        <h1 className="text-xl font-bold text-ink-900">{title}</h1>
      </div>
      {rightSlot}
    </div>
  );
}
