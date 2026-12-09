
import {
  LayoutDashboard,
  FileSearch,
  Users,
  BarChart3,
  Settings,
  BriefcaseBusiness,
  Sparkles
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      active: true
    },
    {
      name: "Resume Matcher",
      icon: FileSearch
    },
    {
      name: "Candidates",
      icon: Users
    },
    {
      name: "Analytics",
      icon: BarChart3
    }
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white flex flex-col p-5">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-blue-600 p-2 rounded-xl">
          <Sparkles size={23} />
        </div>

        <div>
          <h1 className="text-lg font-bold">
            ResumeAI
          </h1>
          <p className="text-xs text-slate-400">
            Intelligent Hiring
          </p>
        </div>
      </div>

      {/* Workspace */}
      <div className="mb-8">
        <p className="text-xs text-slate-500 uppercase mb-4">
          Workspace
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                  item.active
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom menu */}
      <div className="mt-auto space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800">
          <BriefcaseBusiness size={19} />
          Job Management
        </button>

        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800">
          <Settings size={19} />
          Settings
        </button>

        <div className="border-t border-slate-800 pt-5 mt-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center font-bold">
              R
            </div>

            <div>
              <p className="text-sm font-semibold">Admin</p>
              <p className="text-xs text-slate-500">
                Administrator
              </p>
            </div>
          </div>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
