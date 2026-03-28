import { Crown, Moon, Sun } from "lucide-react";
import { motion } from "motion/react";

interface Props {
  isDark: boolean;
  toggleDark: () => void;
  triesLeft?: number | null;
  isPremium?: boolean;
  title?: string;
}

export default function AppHeader({
  isDark,
  toggleDark,
  triesLeft,
  isPremium,
  title,
}: Props) {
  const showCounter = triesLeft != null && Number.isFinite(triesLeft);

  return (
    <header
      className="flex items-center justify-between px-4 py-3 sticky top-0 z-40 border-b border-border/30"
      style={{
        background: isDark
          ? "oklch(9.5% 0.012 270 / 0.95)"
          : "oklch(98% 0.005 270 / 0.95)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="flex items-center gap-2">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-black text-sm"
          style={{
            background:
              "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
          }}
        >
          F
        </div>
        <span className="font-bold text-sm gradient-brand-text">
          {title || "FitTry AI"}
        </span>
      </div>

      <div className="flex items-center gap-2">
        {isPremium ? (
          <div
            className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold"
            style={{
              background: "oklch(72% 0.16 75 / 0.18)",
              color: "oklch(72% 0.16 75)",
            }}
          >
            <Crown size={11} />
            Premium
          </div>
        ) : showCounter ? (
          <div
            className="px-2.5 py-1 rounded-full text-xs font-medium"
            style={{
              background:
                (triesLeft ?? 0) <= 1
                  ? "oklch(55% 0.22 25 / 0.18)"
                  : "oklch(52% 0.26 295 / 0.15)",
              color:
                (triesLeft ?? 0) <= 1
                  ? "oklch(65% 0.22 25)"
                  : "oklch(65% 0.2 295)",
            }}
          >
            {triesLeft} free tries left
          </div>
        ) : null}

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={toggleDark}
          className="w-8 h-8 rounded-full flex items-center justify-center border border-border/50"
          style={{
            background: isDark ? "oklch(16% 0.018 270)" : "oklch(93% 0.01 270)",
          }}
          data-ocid="app.toggle"
        >
          {isDark ? (
            <Sun size={14} style={{ color: "oklch(72% 0.16 75)" }} />
          ) : (
            <Moon size={14} style={{ color: "oklch(52% 0.26 295)" }} />
          )}
        </motion.button>
      </div>
    </header>
  );
}
