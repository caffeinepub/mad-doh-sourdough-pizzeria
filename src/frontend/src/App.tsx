import { Toaster } from "@/components/ui/sonner";
import { Compass, ImageIcon, Shirt, Upload, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import BottomNav from "./components/BottomNav";
import PremiumModal from "./components/PremiumModal";
import ExplorePage from "./pages/Explore";
import GalleryPage from "./pages/Gallery";
import LandingPage from "./pages/Landing";
import ProfilePage from "./pages/Profile";
import TryOnPage from "./pages/TryOn";

export type Tab = "home" | "tryon" | "explore" | "gallery" | "profile";

export interface SavedItem {
  id: string;
  originalUrl: string;
  resultUrl: string;
  outfitName: string;
  savedAt: string;
}

export interface AppState {
  isPremium: boolean;
  triesUsedToday: number;
  savedItems: SavedItem[];
  isDark: boolean;
}

const MAX_FREE_TRIES = 3;

function getInitialState(): AppState {
  try {
    const stored = localStorage.getItem("fittry_state");
    if (stored) {
      const parsed = JSON.parse(stored);
      const today = new Date().toDateString();
      const lastDay = localStorage.getItem("fittry_last_day");
      if (lastDay !== today) {
        localStorage.setItem("fittry_last_day", today);
        return { ...parsed, triesUsedToday: 0 };
      }
      return parsed;
    }
  } catch {
    // ignore
  }
  return {
    isPremium: false,
    triesUsedToday: 0,
    savedItems: [],
    isDark: true,
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [appState, setAppState] = useState<AppState>(getInitialState);
  const [showPremium, setShowPremium] = useState(false);

  useEffect(() => {
    localStorage.setItem("fittry_state", JSON.stringify(appState));
    if (!localStorage.getItem("fittry_last_day")) {
      localStorage.setItem("fittry_last_day", new Date().toDateString());
    }
  }, [appState]);

  useEffect(() => {
    if (appState.isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [appState.isDark]);

  const toggleDark = useCallback(() => {
    setAppState((prev) => ({ ...prev, isDark: !prev.isDark }));
  }, []);

  const consumeTry = useCallback((): boolean => {
    if (appState.isPremium) return true;
    if (appState.triesUsedToday >= MAX_FREE_TRIES) {
      setShowPremium(true);
      return false;
    }
    setAppState((prev) => ({
      ...prev,
      triesUsedToday: prev.triesUsedToday + 1,
    }));
    return true;
  }, [appState.isPremium, appState.triesUsedToday]);

  const saveItem = useCallback((item: SavedItem) => {
    setAppState((prev) => ({
      ...prev,
      savedItems: [item, ...prev.savedItems],
    }));
    toast.success("Outfit saved to gallery!");
  }, []);

  const deleteItem = useCallback((id: string) => {
    setAppState((prev) => ({
      ...prev,
      savedItems: prev.savedItems.filter((i) => i.id !== id),
    }));
    toast.success("Removed from gallery");
  }, []);

  const upgradeToPremium = useCallback(() => {
    setAppState((prev) => ({ ...prev, isPremium: true }));
    setShowPremium(false);
    toast.success("🎉 Welcome to FitTry Premium!");
  }, []);

  const tabs = [
    { id: "home" as Tab, label: "Home", icon: Upload },
    { id: "tryon" as Tab, label: "Try On", icon: Shirt },
    { id: "explore" as Tab, label: "Explore", icon: Compass },
    { id: "gallery" as Tab, label: "Gallery", icon: ImageIcon },
    { id: "profile" as Tab, label: "Profile", icon: User },
  ];

  const triesLeft = appState.isPremium
    ? Number.POSITIVE_INFINITY
    : MAX_FREE_TRIES - appState.triesUsedToday;

  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="max-w-[430px] mx-auto min-h-screen relative flex flex-col bg-background shadow-2xl overflow-hidden">
        <main className="flex-1 overflow-y-auto scrollbar-hide pb-20">
          <AnimatePresence mode="wait">
            {activeTab === "home" && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <LandingPage
                  isDark={appState.isDark}
                  toggleDark={toggleDark}
                  onGetStarted={() => setActiveTab("tryon")}
                  onShowPremium={() => setShowPremium(true)}
                />
              </motion.div>
            )}
            {activeTab === "tryon" && (
              <motion.div
                key="tryon"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <TryOnPage
                  isDark={appState.isDark}
                  toggleDark={toggleDark}
                  triesLeft={triesLeft}
                  isPremium={appState.isPremium}
                  consumeTry={consumeTry}
                  saveItem={saveItem}
                  onShowPremium={() => setShowPremium(true)}
                />
              </motion.div>
            )}
            {activeTab === "explore" && (
              <motion.div
                key="explore"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <ExplorePage
                  isDark={appState.isDark}
                  toggleDark={toggleDark}
                  onTryOutfit={() => setActiveTab("tryon")}
                />
              </motion.div>
            )}
            {activeTab === "gallery" && (
              <motion.div
                key="gallery"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <GalleryPage
                  isDark={appState.isDark}
                  toggleDark={toggleDark}
                  savedItems={appState.savedItems}
                  deleteItem={deleteItem}
                  onStartTryOn={() => setActiveTab("tryon")}
                />
              </motion.div>
            )}
            {activeTab === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <ProfilePage
                  isDark={appState.isDark}
                  toggleDark={toggleDark}
                  isPremium={appState.isPremium}
                  triesUsedToday={appState.triesUsedToday}
                  savedCount={appState.savedItems.length}
                  onShowPremium={() => setShowPremium(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <BottomNav
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        <PremiumModal
          open={showPremium}
          onClose={() => setShowPremium(false)}
          onUpgrade={upgradeToPremium}
        />

        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: appState.isDark ? "oklch(15% 0.02 270)" : "white",
              color: appState.isDark
                ? "oklch(92% 0.01 270)"
                : "oklch(18% 0.02 270)",
              border: "1px solid oklch(52% 0.26 295 / 0.3)",
            },
          }}
        />
      </div>
    </div>
  );
}
