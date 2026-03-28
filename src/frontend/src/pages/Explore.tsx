import { Shirt } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import AppHeader from "../components/AppHeader";

interface Props {
  isDark: boolean;
  toggleDark: () => void;
  onTryOutfit: () => void;
}

type Category = "All" | "Casual" | "Formal" | "Ethnic" | "Streetwear" | "Sport";

const OUTFITS = [
  {
    id: 1,
    name: "Urban Blazer Set",
    category: "Formal",
    img: "https://picsum.photos/seed/formal1/300/400",
  },
  {
    id: 2,
    name: "Floral Summer Dress",
    category: "Casual",
    img: "https://picsum.photos/seed/casual1/300/400",
  },
  {
    id: 3,
    name: "Traditional Saree",
    category: "Ethnic",
    img: "https://picsum.photos/seed/ethnic1/300/400",
  },
  {
    id: 4,
    name: "Hooded Streetwear",
    category: "Streetwear",
    img: "https://picsum.photos/seed/street1/300/400",
  },
  {
    id: 5,
    name: "Yoga Set Pro",
    category: "Sport",
    img: "https://picsum.photos/seed/sport1/300/400",
  },
  {
    id: 6,
    name: "Kurta Pajama",
    category: "Ethnic",
    img: "https://picsum.photos/seed/ethnic2/300/400",
  },
  {
    id: 7,
    name: "Denim & Flannel",
    category: "Casual",
    img: "https://picsum.photos/seed/casual2/300/400",
  },
  {
    id: 8,
    name: "Power Suit",
    category: "Formal",
    img: "https://picsum.photos/seed/formal2/300/400",
  },
  {
    id: 9,
    name: "Bomber Jacket",
    category: "Streetwear",
    img: "https://picsum.photos/seed/street2/300/400",
  },
  {
    id: 10,
    name: "Running Gear",
    category: "Sport",
    img: "https://picsum.photos/seed/sport2/300/400",
  },
  {
    id: 11,
    name: "Anarkali Suit",
    category: "Ethnic",
    img: "https://picsum.photos/seed/ethnic3/300/400",
  },
  {
    id: 12,
    name: "Linen Co-ord Set",
    category: "Casual",
    img: "https://picsum.photos/seed/casual3/300/400",
  },
];

const CATEGORIES: Category[] = [
  "All",
  "Casual",
  "Formal",
  "Ethnic",
  "Streetwear",
  "Sport",
];

export default function ExplorePage({
  isDark,
  toggleDark,
  onTryOutfit,
}: Props) {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? OUTFITS
      : OUTFITS.filter((o) => o.category === activeCategory);

  return (
    <div>
      <AppHeader
        isDark={isDark}
        toggleDark={toggleDark}
        title="Explore Styles"
      />

      <div className="px-4 py-3 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2 w-max">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all"
              style={{
                background:
                  activeCategory === cat
                    ? "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))"
                    : isDark
                      ? "oklch(15% 0.018 270)"
                      : "oklch(93% 0.01 270)",
                color:
                  activeCategory === cat ? "white" : "oklch(55% 0.015 270)",
              }}
              data-ocid="explore.tab"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pb-4" data-ocid="explore.list">
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((outfit, i) => (
            <motion.div
              key={outfit.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              className="rounded-2xl overflow-hidden border border-border/40"
              style={{ background: isDark ? "oklch(13% 0.014 270)" : "white" }}
              data-ocid={`explore.item.${i + 1}`}
            >
              <div className="relative">
                <img
                  src={outfit.img}
                  alt={outfit.name}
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
                  className="absolute top-2 left-2 text-xs font-medium px-2 py-0.5 rounded-full"
                  style={{
                    background: "oklch(52% 0.26 295 / 0.85)",
                    color: "white",
                  }}
                >
                  {outfit.category}
                </span>
              </div>
              <div className="p-2.5">
                <div className="text-xs font-semibold text-foreground mb-2 truncate">
                  {outfit.name}
                </div>
                <button
                  type="button"
                  className="w-full py-1.5 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
                  }}
                  onClick={onTryOutfit}
                  data-ocid={`explore.try.button.${i + 1}`}
                >
                  <Shirt size={11} /> Try This
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
