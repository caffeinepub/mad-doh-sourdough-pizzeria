import { Button } from "@/components/ui/button";
import { ImageIcon, Plus, Share2, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import type { SavedItem } from "../App";
import AppHeader from "../components/AppHeader";

interface Props {
  isDark: boolean;
  toggleDark: () => void;
  savedItems: SavedItem[];
  deleteItem: (id: string) => void;
  onStartTryOn: () => void;
}

export default function GalleryPage({
  isDark,
  toggleDark,
  savedItems,
  deleteItem,
  onStartTryOn,
}: Props) {
  return (
    <div>
      <AppHeader isDark={isDark} toggleDark={toggleDark} title="My Gallery" />

      <div className="px-4 py-4">
        {savedItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
            data-ocid="gallery.empty_state"
          >
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5"
              style={{ background: "oklch(52% 0.26 295 / 0.12)" }}
            >
              <ImageIcon size={36} style={{ color: "oklch(52% 0.26 295)" }} />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">
              No saved outfits yet
            </h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              Try on outfits and save the ones you love. They'll appear here.
            </p>
            <Button
              className="h-11 px-6 rounded-2xl border-0 text-white"
              style={{
                background:
                  "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
              }}
              onClick={onStartTryOn}
              data-ocid="gallery.primary_button"
            >
              <Plus size={15} className="mr-2" /> Start Trying Outfits
            </Button>
          </motion.div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-foreground">
                {savedItems.length} saved outfits
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3" data-ocid="gallery.list">
              <AnimatePresence>
                {savedItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-2xl overflow-hidden border border-border/40"
                    style={{
                      background: isDark ? "oklch(13% 0.014 270)" : "white",
                    }}
                    data-ocid={`gallery.item.${i + 1}`}
                  >
                    <div className="relative">
                      <img
                        src={item.resultUrl}
                        alt={item.outfitName}
                        className="w-full h-44 object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to top, oklch(5% 0.02 270 / 0.5) 0%, transparent 50%)",
                        }}
                      />
                      <span
                        className="absolute top-2 right-2 text-xs font-bold px-1.5 py-0.5 rounded-full"
                        style={{
                          background:
                            "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
                          color: "white",
                        }}
                      >
                        AI ✓
                      </span>
                    </div>
                    <div className="p-2.5">
                      <div className="text-xs font-semibold text-foreground mb-0.5 truncate">
                        {item.outfitName}
                      </div>
                      <div className="text-xs text-muted-foreground mb-2">
                        {item.savedAt}
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          className="flex-1 py-1 rounded-lg text-xs border border-border/50 text-muted-foreground flex items-center justify-center gap-1"
                          onClick={() => {
                            toast.success("Share link copied!");
                          }}
                          data-ocid={`gallery.share.button.${i + 1}`}
                        >
                          <Share2 size={10} /> Share
                        </button>
                        <button
                          type="button"
                          className="py-1 px-2 rounded-lg text-xs border flex items-center justify-center"
                          style={{
                            borderColor: "oklch(55% 0.22 25 / 0.3)",
                            color: "oklch(60% 0.22 25)",
                          }}
                          onClick={() => deleteItem(item.id)}
                          data-ocid={`gallery.delete_button.${i + 1}`}
                        >
                          <Trash2 size={10} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
