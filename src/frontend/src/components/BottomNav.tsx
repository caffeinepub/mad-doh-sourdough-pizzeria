import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import type { Tab } from "../App";

interface TabDef {
  id: Tab;
  label: string;
  icon: LucideIcon;
}

interface Props {
  tabs: TabDef[];
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export default function BottomNav({ tabs, activeTab, onTabChange }: Props) {
  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 border-t border-border/50"
      style={{
        background: "oklch(9.5% 0.012 270 / 0.95)",
        backdropFilter: "blur(16px)",
      }}
      data-ocid="app.tab"
    >
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              type="button"
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all"
              data-ocid={`nav.${tab.id}.link`}
            >
              {isActive && (
                <motion.div
                  layoutId="tab-bg"
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(52% 0.26 295 / 0.18), oklch(62% 0.24 340 / 0.18))",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <Icon
                size={20}
                className="relative z-10 transition-all"
                style={{
                  color: isActive
                    ? "oklch(62% 0.24 340)"
                    : "oklch(55% 0.015 270)",
                }}
              />
              <span
                className="relative z-10 text-[10px] font-medium transition-all"
                style={{
                  color: isActive
                    ? "oklch(62% 0.24 340)"
                    : "oklch(55% 0.015 270)",
                }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
