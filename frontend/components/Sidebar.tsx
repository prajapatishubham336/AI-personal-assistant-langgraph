
"use client";

import {
  Activity,
  Bot,
  BrainCircuit,
  Code2,
  FileText,
  LayoutDashboard,
  Search,
  Settings2,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

type NavigationItem = {
  label: string;
  icon: LucideIcon;
  active?: boolean;
};

const navigation: NavigationItem[] = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "AI Assistant", icon: Sparkles },
  { label: "My Agents", icon: Bot },
  { label: "Research", icon: Search },
  { label: "Files", icon: FileText },
  { label: "Code Studio", icon: Code2 },
  { label: "Activity", icon: Activity },
];

export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Main sidebar">
      {/* Brand */}
      <div className="brand">
        <div className="brand-mark" aria-hidden="true">
          <BrainCircuit size={22} strokeWidth={2} />
        </div>

        <div className="brand-copy">
          <strong>PERSONAL ASSISTANT</strong>
          <span>CREATED BY SHUBHAM</span>
        </div>
      </div>

      {/* Workspace */}
      <div className="workspace-label">WORKSPACE</div>

      {/* Navigation */}
      <nav className="nav-list" aria-label="Workspace navigation">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.label}
              className={`nav-item ${item.active ? "active" : ""}`}
              href="#"
              aria-current={item.active ? "page" : undefined}
              title={item.label}
            >
              <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="sidebar-bottom">
        <a
          className="nav-item settings-item"
          href="#"
          title="Settings"
        >
          <Settings2 size={18} strokeWidth={1.9} aria-hidden="true" />
          <span>Settings</span>
        </a>

        <div className="profile-mini">
          <div className="avatar" aria-label="Shubham profile">
            S
          </div>

          <div className="profile-copy">
            <strong>Shubham</strong>
            <span>Personal workspace</span>
          </div>

          <span className="online-dot" title="Online" />
        </div>
      </div>
    </aside>
  );
}
