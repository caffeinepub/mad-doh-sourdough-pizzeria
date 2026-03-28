import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  Crown,
  ImageIcon,
  Moon,
  Shirt,
  Star,
  Sun,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import AppHeader from "../components/AppHeader";

interface Props {
  isDark: boolean;
  toggleDark: () => void;
  isPremium: boolean;
  triesUsedToday: number;
  savedCount: number;
  onShowPremium: () => void;
}

const MAX_FREE = 3;

export default function ProfilePage({
  isDark,
  toggleDark,
  isPremium,
  triesUsedToday,
  savedCount,
  onShowPremium,
}: Props) {
  const triesLeft = isPremium
    ? "∞"
    : `${Math.max(0, MAX_FREE - triesUsedToday)}`;

  const menuItems = [
    {
      icon: isDark ? Sun : Moon,
      label: isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
      action: toggleDark,
      id: "profile.toggle",
    },
    {
      icon: Star,
      label: "Rate FitTry AI",
      action: () => {},
      id: "profile.secondary_button",
    },
  ];

  return (
    <div>
      <AppHeader isDark={isDark} toggleDark={toggleDark} title="My Profile" />

      <div className="px-4 py-5 space-y-4" data-ocid="profile.section">
        {/* Avatar & status */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center py-6 rounded-3xl border border-border/50"
          style={{ background: isDark ? "oklch(13% 0.014 270)" : "white" }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-3"
            style={{
              background:
                "linear-gradient(135deg, oklch(52% 0.26 295 / 0.3), oklch(62% 0.24 340 / 0.3))",
              border: "2px solid oklch(52% 0.26 295 / 0.4)",
            }}
          >
            👗
          </div>
          <div className="font-bold text-foreground text-lg">Fashion Lover</div>
          {isPremium ? (
            <div
              className="flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full text-sm font-bold"
              style={{
                background: "oklch(72% 0.16 75 / 0.18)",
                color: "oklch(72% 0.16 75)",
              }}
            >
              <Crown size={13} /> Premium Member
            </div>
          ) : (
            <div
              className="mt-2 px-3 py-1 rounded-full text-xs font-medium"
              style={{
                background: "oklch(52% 0.26 295 / 0.12)",
                color: "oklch(65% 0.2 295)",
              }}
            >
              Free Plan
            </div>
          )}
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              icon: Shirt,
              label: "Tries Today",
              value: triesUsedToday.toString(),
            },
            { icon: Zap, label: "Tries Left", value: triesLeft },
            { icon: ImageIcon, label: "Saved", value: savedCount.toString() },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl p-3 text-center border border-border/50"
              style={{ background: isDark ? "oklch(13% 0.014 270)" : "white" }}
            >
              <stat.icon
                size={18}
                className="mx-auto mb-1"
                style={{ color: "oklch(62% 0.24 340)" }}
              />
              <div className="font-black text-xl gradient-brand-text">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Daily usage bar */}
        {!isPremium && (
          <div
            className="rounded-2xl p-4 border border-border/50"
            style={{ background: isDark ? "oklch(13% 0.014 270)" : "white" }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">
                Daily Free Tries
              </span>
              <span className="text-sm font-bold gradient-brand-text">
                {triesUsedToday}/{MAX_FREE}
              </span>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ background: "oklch(20% 0.02 270)" }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(triesUsedToday / MAX_FREE) * 100}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
                }}
              />
            </div>
            <div className="text-xs text-muted-foreground mt-1.5">
              Resets daily at midnight
            </div>
          </div>
        )}

        {/* Upgrade CTA */}
        {!isPremium && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl p-4 relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, oklch(52% 0.26 295 / 0.18), oklch(62% 0.24 340 / 0.18))",
              border: "1.5px solid oklch(52% 0.26 295 / 0.35)",
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <Crown size={24} style={{ color: "oklch(72% 0.16 75)" }} />
              <div>
                <div className="font-bold text-foreground text-sm">
                  Upgrade to Premium
                </div>
                <div className="text-xs text-muted-foreground">
                  Unlimited try-ons + HD quality
                </div>
              </div>
            </div>
            <Button
              className="w-full h-11 text-sm font-bold rounded-xl border-0 text-white"
              style={{
                background:
                  "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
              }}
              onClick={onShowPremium}
              data-ocid="profile.open_modal_button"
            >
              <Crown size={14} className="mr-2" /> Upgrade — ₹299/month
            </Button>
          </motion.div>
        )}

        {/* Settings */}
        <div
          className="rounded-2xl overflow-hidden border border-border/50"
          style={{ background: isDark ? "oklch(13% 0.014 270)" : "white" }}
        >
          {menuItems.map((item) => (
            <button
              type="button"
              key={item.label}
              onClick={item.action}
              className="w-full flex items-center gap-3 px-4 py-3.5 border-b border-border/30 last:border-0"
              data-ocid={item.id}
            >
              <item.icon size={17} style={{ color: "oklch(62% 0.24 340)" }} />
              <span className="flex-1 text-sm text-foreground text-left">
                {item.label}
              </span>
              <ChevronRight size={15} className="text-muted-foreground" />
            </button>
          ))}
        </div>

        <div className="text-center pb-4">
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
