import { Home, PlusCircle, ListChecks, User, Briefcase } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// Bottom tab bar, deliberately close to the PhonePe / Google Pay pattern:
// persistent, icon + label, active tab in the brand color, safe-area aware.
export default function BottomNav() {
  const { user } = useAuth();
  const isWorker = user?.role === "worker";

  const tabs = isWorker
    ? [
        { to: "/worker", label: "Jobs", icon: Briefcase, end: true },
        { to: "/worker/activity", label: "Activity", icon: ListChecks },
        { to: "/profile", label: "Profile", icon: User },
      ]
    : [
        { to: "/customer", label: "Home", icon: Home, end: true },
        { to: "/customer/post-job", label: "Post job", icon: PlusCircle },
        { to: "/customer/activity", label: "Activity", icon: ListChecks },
        { to: "/profile", label: "Profile", icon: User },
      ];

  return (
    <nav className="sticky bottom-0 z-10 border-t border-black/5 bg-white pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-md items-stretch justify-around">
        {tabs.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              [
                "flex flex-1 flex-col items-center gap-1 py-2.5 text-xs font-medium transition-colors",
                isActive ? "text-brand-500" : "text-ink-500",
              ].join(" ")
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={22} strokeWidth={isActive ? 2.4 : 2} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
