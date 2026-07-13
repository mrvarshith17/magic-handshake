import { ReactNode } from "react";
import BottomNav from "./BottomNav";

interface AppShellProps {
  children: ReactNode;
  hideNav?: boolean;
}

// Centers the app in a phone-width column on desktop (like opening PhonePe/GPay
// web) and goes full width on mobile. Keeps content scrollable between the
// sticky TopBar (rendered per-page) and the sticky BottomNav.
export default function AppShell({ children, hideNav = false }: AppShellProps) {
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-surface shadow-2xl">
      <div className="no-scrollbar flex-1 overflow-y-auto pb-4">{children}</div>
      {!hideNav && <BottomNav />}
    </div>
  );
}
