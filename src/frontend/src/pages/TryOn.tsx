import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  AlertTriangle,
  Camera,
  Crown,
  Link2,
  RefreshCw,
  Save,
  Share2,
  Shirt,
  Upload,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import type { SavedItem } from "../App";
import AppHeader from "../components/AppHeader";

interface Props {
  isDark: boolean;
  toggleDark: () => void;
  triesLeft: number;
  isPremium: boolean;
  consumeTry: () => boolean;
  saveItem: (item: SavedItem) => void;
  onShowPremium: () => void;
}

type Step = "upload-photo" | "add-outfit" | "processing" | "result";

const PROCESSING_MESSAGES = [
  "Analyzing body shape...",
  "Detecting key points...",
  "Mapping outfit to body...",
  "Adjusting lighting & shadows...",
  "Rendering HD result...",
  "Finalizing AI output...",
];

const MOCK_PRODUCTS = [
  {
    name: "Trendy Urban Blazer",
    price: "₹4,299",
    platform: "Amazon",
    platformColor: "oklch(65% 0.2 65)",
    buyUrl: "#",
  },
  {
    name: "Floral Maxi Dress",
    price: "₹1,899",
    platform: "Myntra",
    platformColor: "oklch(62% 0.24 340)",
    buyUrl: "#",
  },
  {
    name: "Ethnic Kurta Set",
    price: "₹2,499",
    platform: "Ajio",
    platformColor: "oklch(55% 0.22 25)",
    buyUrl: "#",
  },
  {
    name: "Denim Jacket",
    price: "₹3,199",
    platform: "Flipkart",
    platformColor: "oklch(52% 0.22 255)",
    buyUrl: "#",
  },
];

const RESULT_IMAGES = [
  "https://picsum.photos/seed/fashion1/400/600",
  "https://picsum.photos/seed/fashion2/400/600",
  "https://picsum.photos/seed/fashion3/400/600",
  "https://picsum.photos/seed/fashion4/400/600",
];

export default function TryOnPage({
  isDark,
  toggleDark,
  triesLeft,
  isPremium,
  consumeTry,
  saveItem,
  onShowPremium,
}: Props) {
  const [step, setStep] = useState<Step>("upload-photo");
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [outfitMethod, setOutfitMethod] = useState<"link" | "upload">("link");
  const [linkInput, setLinkInput] = useState("");
  const [outfitImage, setOutfitImage] = useState<string | null>(null);
  const [mockProduct, setMockProduct] = useState<
    (typeof MOCK_PRODUCTS)[0] | null
  >(null);
  const [progress, setProgress] = useState(0);
  const [progressMsg, setProgressMsg] = useState(PROCESSING_MESSAGES[0]);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const outfitInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = useCallback((file: File) => {
    const url = URL.createObjectURL(file);
    setUserPhoto(url);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file?.type.startsWith("image/")) {
        handlePhotoUpload(file);
      }
    },
    [handlePhotoUpload],
  );

  const handleOutfitUpload = useCallback((file: File) => {
    const url = URL.createObjectURL(file);
    setOutfitImage(url);
    setMockProduct(null);
  }, []);

  const parseLink = useCallback(() => {
    if (!linkInput.trim()) return;
    const lower = linkInput.toLowerCase();
    let product = MOCK_PRODUCTS[0];
    if (lower.includes("myntra")) product = MOCK_PRODUCTS[1];
    else if (lower.includes("ajio")) product = MOCK_PRODUCTS[2];
    else if (lower.includes("flipkart")) product = MOCK_PRODUCTS[3];
    toast.success("Product extracted!");
    setMockProduct(product);
    setOutfitImage(RESULT_IMAGES[MOCK_PRODUCTS.indexOf(product)]);
  }, [linkInput]);

  const startTryOn = useCallback(async () => {
    if (!consumeTry()) return;
    setStep("processing");
    setProgress(0);
    for (let i = 0; i < PROCESSING_MESSAGES.length; i++) {
      await new Promise((r) => setTimeout(r, 700));
      setProgressMsg(PROCESSING_MESSAGES[i]);
      setProgress(Math.round(((i + 1) / PROCESSING_MESSAGES.length) * 100));
    }
    const resultIdx = Math.floor(Math.random() * RESULT_IMAGES.length);
    setResultImage(RESULT_IMAGES[resultIdx]);
    setStep("result");
  }, [consumeTry]);

  const handleSave = useCallback(() => {
    if (!resultImage) return;
    const item: SavedItem = {
      id: Date.now().toString(),
      originalUrl: userPhoto || "https://picsum.photos/seed/user1/400/600",
      resultUrl: resultImage,
      outfitName: mockProduct?.name || "Custom Outfit",
      savedAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
    saveItem(item);
  }, [resultImage, userPhoto, mockProduct, saveItem]);

  const handleShare = useCallback(() => {
    toast.success("Share link copied!");
  }, []);

  const reset = useCallback(() => {
    setStep("upload-photo");
    setUserPhoto(null);
    setOutfitImage(null);
    setMockProduct(null);
    setLinkInput("");
    setResultImage(null);
    setProgress(0);
  }, []);

  const noTriesLeft = !isPremium && triesLeft <= 0;

  return (
    <div>
      <AppHeader
        isDark={isDark}
        toggleDark={toggleDark}
        triesLeft={triesLeft}
        isPremium={isPremium}
        title="Try Outfit"
      />

      <div className="px-4 py-4">
        {noTriesLeft && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 rounded-2xl flex items-start gap-3"
            style={{
              background: "oklch(55% 0.22 25 / 0.12)",
              border: "1px solid oklch(55% 0.22 25 / 0.3)",
            }}
          >
            <AlertTriangle
              size={16}
              style={{ color: "oklch(65% 0.22 25)" }}
              className="mt-0.5 flex-shrink-0"
            />
            <div className="flex-1">
              <div
                className="text-sm font-semibold"
                style={{ color: "oklch(65% 0.22 25)" }}
              >
                Daily limit reached
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                You've used all 3 free tries today.
              </div>
            </div>
            <Button
              size="sm"
              className="h-7 text-xs border-0 text-white rounded-lg"
              style={{
                background:
                  "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
              }}
              onClick={onShowPremium}
              data-ocid="tryon.open_modal_button"
            >
              <Crown size={11} className="mr-1" /> Upgrade
            </Button>
          </motion.div>
        )}

        {/* Step 1: Upload Photo */}
        {step === "upload-photo" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-lg font-bold text-foreground mb-1">
              Step 1: Your Photo
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Upload a full-body photo for best results
            </p>

            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handlePhotoUpload(f);
              }}
            />

            {userPhoto ? (
              <div className="relative rounded-2xl overflow-hidden mb-4">
                <img
                  src={userPhoto}
                  alt="Your uploaded selfie"
                  className="w-full h-64 object-cover"
                />
                <div
                  className="absolute inset-0 flex items-end p-3"
                  style={{
                    background:
                      "linear-gradient(to top, oklch(5% 0.02 270 / 0.7) 0%, transparent 60%)",
                  }}
                >
                  <span className="text-white text-xs font-medium">
                    ✓ Photo selected
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setUserPhoto(null)}
                  className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/50 flex items-center justify-center"
                >
                  <RefreshCw size={12} className="text-white" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="border-2 border-dashed rounded-2xl p-8 text-center mb-4 transition-all cursor-pointer w-full"
                style={{
                  borderColor: isDragging
                    ? "oklch(52% 0.26 295)"
                    : "oklch(35% 0.04 270)",
                  background: isDragging
                    ? "oklch(52% 0.26 295 / 0.08)"
                    : isDark
                      ? "oklch(13% 0.014 270)"
                      : "oklch(96% 0.008 270)",
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => photoInputRef.current?.click()}
                onKeyDown={(e) =>
                  e.key === "Enter" && photoInputRef.current?.click()
                }
                data-ocid="tryon.dropzone"
              >
                <Upload
                  size={32}
                  className="mx-auto mb-3"
                  style={{ color: "oklch(52% 0.26 295)" }}
                />
                <div className="font-semibold text-foreground text-sm mb-1">
                  Drop photo here or tap to upload
                </div>
                <div className="text-xs text-muted-foreground">
                  JPG, PNG supported • Full body preferred
                </div>
              </button>
            )}

            <div className="grid grid-cols-2 gap-3 mb-4">
              <Button
                variant="outline"
                className="h-11 rounded-xl text-sm"
                onClick={() => photoInputRef.current?.click()}
                data-ocid="tryon.upload_button"
              >
                <Upload size={15} className="mr-2" /> Gallery
              </Button>
              <Button
                variant="outline"
                className="h-11 rounded-xl text-sm"
                onClick={() => photoInputRef.current?.click()}
                data-ocid="tryon.secondary_button"
              >
                <Camera size={15} className="mr-2" /> Camera
              </Button>
            </div>

            <Button
              className="w-full h-12 text-base font-bold rounded-2xl border-0 text-white"
              style={{
                background: userPhoto
                  ? "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))"
                  : undefined,
              }}
              disabled={!userPhoto}
              onClick={() => setStep("add-outfit")}
              data-ocid="tryon.primary_button"
            >
              Continue to Outfit Selection →
            </Button>
          </motion.div>
        )}

        {/* Step 2: Add Outfit */}
        {step === "add-outfit" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-lg font-bold text-foreground mb-1">
              Step 2: Choose Outfit
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Paste a link or upload an outfit
            </p>

            <div
              className="flex rounded-xl p-1 mb-4"
              style={{
                background: isDark
                  ? "oklch(15% 0.018 270)"
                  : "oklch(93% 0.01 270)",
              }}
            >
              {(["link", "upload"] as const).map((method) => (
                <button
                  type="button"
                  key={method}
                  className="flex-1 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1.5"
                  style={{
                    background:
                      outfitMethod === method
                        ? "linear-gradient(135deg, oklch(52% 0.26 295 / 0.3), oklch(62% 0.24 340 / 0.3))"
                        : "transparent",
                    color:
                      outfitMethod === method
                        ? "oklch(68% 0.2 295)"
                        : "oklch(55% 0.015 270)",
                  }}
                  onClick={() => setOutfitMethod(method)}
                  data-ocid="tryon.tab"
                >
                  {method === "link" ? (
                    <>
                      <Link2 size={13} /> Paste Link
                    </>
                  ) : (
                    <>
                      <Upload size={13} /> Upload Image
                    </>
                  )}
                </button>
              ))}
            </div>

            {outfitMethod === "link" ? (
              <div className="space-y-3 mb-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Paste Amazon, Myntra, Flipkart link..."
                    value={linkInput}
                    onChange={(e) => setLinkInput(e.target.value)}
                    className="flex-1 h-11 rounded-xl text-sm bg-muted/50"
                    data-ocid="tryon.input"
                  />
                  <Button
                    className="h-11 px-4 rounded-xl border-0 text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
                    }}
                    onClick={parseLink}
                    disabled={!linkInput.trim()}
                  >
                    Extract
                  </Button>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {[
                    {
                      label: "amazon.in/...",
                      val: "https://amazon.in/dp/blazer",
                    },
                    {
                      label: "myntra.com/...",
                      val: "https://myntra.com/floral-dress",
                    },
                  ].map((s) => (
                    <button
                      type="button"
                      key={s.val}
                      className="px-2.5 py-1 rounded-full text-xs border border-border/50 text-muted-foreground"
                      onClick={() => setLinkInput(s.val)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                {mockProduct && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl p-3 border border-border/50 flex items-center gap-3"
                    style={{
                      background: isDark ? "oklch(15% 0.018 270)" : "white",
                    }}
                  >
                    <img
                      src={
                        outfitImage ||
                        "https://picsum.photos/seed/outfit/80/100"
                      }
                      alt={mockProduct.name}
                      className="w-16 h-20 object-cover rounded-xl flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-foreground text-sm truncate">
                        {mockProduct.name}
                      </div>
                      <div className="font-bold text-lg gradient-brand-text">
                        {mockProduct.price}
                      </div>
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{
                          color: mockProduct.platformColor,
                          background: `${mockProduct.platformColor.replace(")", " / 0.15)")}`,
                        }}
                      >
                        {mockProduct.platform}
                      </span>
                    </div>
                  </motion.div>
                )}
              </div>
            ) : (
              <div className="mb-4">
                <input
                  ref={outfitInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleOutfitUpload(f);
                  }}
                />
                {outfitImage ? (
                  <div className="relative rounded-2xl overflow-hidden">
                    <img
                      src={outfitImage}
                      alt="Selected outfit"
                      className="w-full h-48 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setOutfitImage(null)}
                      className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/50 flex items-center justify-center"
                    >
                      <RefreshCw size={12} className="text-white" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer w-full"
                    style={{
                      borderColor: "oklch(35% 0.04 270)",
                      background: isDark
                        ? "oklch(13% 0.014 270)"
                        : "oklch(96% 0.008 270)",
                    }}
                    onClick={() => outfitInputRef.current?.click()}
                    onKeyDown={(e) =>
                      e.key === "Enter" && outfitInputRef.current?.click()
                    }
                    data-ocid="tryon.dropzone"
                  >
                    <Shirt
                      size={28}
                      className="mx-auto mb-2"
                      style={{ color: "oklch(62% 0.24 340)" }}
                    />
                    <div className="font-semibold text-foreground text-sm mb-1">
                      Upload outfit
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Any clothing item
                    </div>
                  </button>
                )}
              </div>
            )}

            <div className="flex gap-2">
              <Button
                variant="outline"
                className="h-12 flex-1 rounded-2xl"
                onClick={() => setStep("upload-photo")}
              >
                ← Back
              </Button>
              <Button
                className="h-12 flex-[2] text-sm font-bold rounded-2xl border-0 text-white"
                style={{
                  background:
                    outfitImage || mockProduct
                      ? "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))"
                      : undefined,
                }}
                disabled={!outfitImage && !mockProduct}
                onClick={startTryOn}
                data-ocid="tryon.submit_button"
              >
                <Shirt size={15} className="mr-2" /> Try This Outfit!
              </Button>
            </div>
          </motion.div>
        )}

        {/* Processing */}
        {step === "processing" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 text-center"
            data-ocid="tryon.loading_state"
          >
            <div
              className="w-20 h-20 rounded-3xl mx-auto mb-6 flex items-center justify-center animate-pulse-glow"
              style={{
                background:
                  "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
              }}
            >
              <Shirt size={36} className="text-white" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">
              AI is Working Magic ✨
            </h3>
            <p className="text-sm text-muted-foreground mb-6">{progressMsg}</p>
            <div className="max-w-xs mx-auto space-y-2">
              <Progress value={progress} className="h-2 rounded-full" />
              <div className="text-xs text-muted-foreground">
                {progress}% complete
              </div>
            </div>
          </motion.div>
        )}

        {/* Result */}
        {step === "result" && resultImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-ocid="tryon.success_state"
          >
            <h2 className="text-lg font-bold text-foreground mb-1">
              Your AI Try-On Result ✨
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Here's how the outfit fits you!
            </p>

            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={userPhoto || "https://picsum.photos/seed/user1/300/400"}
                  alt="Before outfit"
                  className="w-full h-56 object-cover"
                />
                <div className="absolute bottom-2 left-2 right-2">
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{
                      background: "oklch(5% 0.02 270 / 0.8)",
                      color: "oklch(75% 0.01 270)",
                    }}
                  >
                    Original
                  </span>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={resultImage}
                  alt="After AI fitting"
                  className="w-full h-56 object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(52% 0.26 295 / 0.2), oklch(62% 0.24 340 / 0.15))",
                  }}
                />
                <div className="absolute top-2 right-2">
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
                      color: "white",
                    }}
                  >
                    AI Fitted ✓
                  </span>
                </div>
                <div className="absolute bottom-2 left-2">
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{
                      background: "oklch(5% 0.02 270 / 0.8)",
                      color: "oklch(75% 0.01 270)",
                    }}
                  >
                    AI Result
                  </span>
                </div>
              </div>
            </div>

            {mockProduct && (
              <div
                className="rounded-2xl p-3 mb-4 border border-border/50 flex items-center gap-3"
                style={{
                  background: isDark ? "oklch(15% 0.018 270)" : "white",
                }}
              >
                <div className="flex-1">
                  <div className="font-semibold text-foreground text-sm">
                    {mockProduct.name}
                  </div>
                  <div className="font-bold gradient-brand-text">
                    {mockProduct.price}
                  </div>
                </div>
                <a
                  href={mockProduct.buyUrl}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
                  }}
                >
                  Buy Now
                </a>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mb-3">
              <Button
                variant="outline"
                className="h-11 rounded-xl text-sm"
                onClick={handleSave}
                data-ocid="tryon.save_button"
              >
                <Save size={14} className="mr-2" /> Save
              </Button>
              <Button
                variant="outline"
                className="h-11 rounded-xl text-sm"
                onClick={handleShare}
                data-ocid="tryon.secondary_button"
              >
                <Share2 size={14} className="mr-2" /> Share
              </Button>
            </div>
            <Button
              className="w-full h-11 rounded-xl text-sm border-0 text-white"
              style={{
                background:
                  "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
              }}
              onClick={reset}
              data-ocid="tryon.primary_button"
            >
              <RefreshCw size={14} className="mr-2" /> Try Another Outfit
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
