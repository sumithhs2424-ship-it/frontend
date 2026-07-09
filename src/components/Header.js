import { Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Header({ userInfo, onLogout }) {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate("/");
  };

  return (
    <header className="mb-8 rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_25px_60px_rgba(15,23,42,0.45)] backdrop-blur sm:p-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="rounded-[24px] bg-gradient-to-br from-cyan-400 to-violet-500 p-4 shadow-[0_18px_40px_rgba(56,189,248,0.3)]">
            <Sparkles size={34} className="text-white" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300 ">
              Billing Hub
            </p>
            <h3 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-1xl">
              Professional Billing Software
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">
              Search inventory, add items in one click, and generate polished invoices from one dashboard.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start lg:self-auto">
          <div className="flex flex-col items-end text-right">
            <p className="text-xs text-slate-300">Signed in as</p>
            <p className="text-sm font-semibold text-white">
              {userInfo.username ? `@${userInfo.username}` : (userInfo.email || 'User')}
            </p>
          </div>
          <button
            onClick={handleLogoutClick}
            className="inline-flex items-center gap-2 rounded-full bg-red-600/90 px-3 py-2 text-sm font-semibold text-white hover:bg-red-500 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
    
  );
}
