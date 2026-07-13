import { LogOut, ShieldCheck, Globe } from "lucide-react";
import TopBar from "../components/layout/TopBar";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, logout } = useAuth();

  return (
    <div>
      <TopBar title="Profile" />
      <div className="space-y-5 px-5 pb-8">
        <Card className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-xl font-bold text-white">
            {(user?.name ?? "U").charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-ink-900">{user?.name}</p>
            <p className="text-sm text-ink-500">+91 {user?.phone}</p>
          </div>
        </Card>

        <Card className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck size={20} className="text-brand-500" />
            <div>
              <p className="font-medium text-ink-900">Identity verification</p>
              <p className="text-sm text-ink-500">
                {user?.kycVerified ? "Verified" : "Not verified yet"}
              </p>
            </div>
          </div>
          {!user?.kycVerified && (
            <button className="text-sm font-semibold text-brand-500">Verify</button>
          )}
        </Card>

        <Card className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Globe size={20} className="text-brand-500" />
            <p className="font-medium text-ink-900">Language</p>
          </div>
          <span className="text-sm text-ink-500">English</span>
        </Card>

        <Button variant="danger" fullWidth icon={<LogOut size={18} />} onClick={logout}>
          Log out
        </Button>
      </div>
    </div>
  );
}
