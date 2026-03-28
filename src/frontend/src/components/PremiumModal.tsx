import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Check, Crown, Shield, Star, Zap } from "lucide-react";
import { motion } from "motion/react";

interface Props {
  open: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

const BENEFITS = [
  { icon: Zap, text: "Unlimited AI try-ons per day" },
  { icon: Star, text: "HD quality renders (4K output)" },
  { icon: Shield, text: "Priority processing (<3 sec)" },
  { icon: Crown, text: "500+ exclusive premium styles" },
];

export default function PremiumModal({ open, onClose, onUpgrade }: Props) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-[380px] mx-auto border-0 p-0 overflow-hidden"
        style={{ background: "oklch(11% 0.015 270)" }}
        data-ocid="premium.modal"
      >
        <div
          className="relative px-6 pt-8 pb-6 text-center"
          style={{
            background:
              "linear-gradient(135deg, oklch(52% 0.26 295 / 0.3), oklch(62% 0.24 340 / 0.3))",
          }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay: 3,
            }}
            className="inline-block mb-3"
          >
            <Crown size={40} style={{ color: "oklch(72% 0.16 75)" }} />
          </motion.div>
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white text-center">
              Unlock FitTry Premium
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm mt-1" style={{ color: "oklch(72% 0.015 270)" }}>
            Try unlimited outfits with HD AI quality
          </p>
        </div>

        <div className="px-6 pb-6">
          <div className="space-y-3 my-5">
            {BENEFITS.map((b) => (
              <motion.div
                key={b.text}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(52% 0.26 295 / 0.25), oklch(62% 0.24 340 / 0.25))",
                  }}
                >
                  <b.icon size={15} style={{ color: "oklch(62% 0.24 340)" }} />
                </div>
                <span
                  className="text-sm"
                  style={{ color: "oklch(85% 0.01 270)" }}
                >
                  {b.text}
                </span>
                <Check
                  size={14}
                  className="ml-auto"
                  style={{ color: "oklch(63% 0.17 145)" }}
                />
              </motion.div>
            ))}
          </div>

          <div
            className="rounded-2xl p-4 mb-4"
            style={{ background: "oklch(15% 0.018 270)" }}
          >
            <div className="flex items-center justify-between mb-1">
              <div>
                <div className="text-white font-bold text-lg">
                  ₹299{" "}
                  <span
                    className="text-sm font-normal"
                    style={{ color: "oklch(58% 0.015 270)" }}
                  >
                    /month
                  </span>
                </div>
                <div
                  className="text-xs"
                  style={{ color: "oklch(58% 0.015 270)" }}
                >
                  Cancel anytime
                </div>
              </div>
              <div
                className="px-2 py-1 rounded-full text-xs font-bold"
                style={{
                  background: "oklch(72% 0.16 75 / 0.2)",
                  color: "oklch(72% 0.16 75)",
                }}
              >
                POPULAR
              </div>
            </div>
            <div
              className="mt-2 pt-2 border-t text-sm"
              style={{
                borderColor: "oklch(24% 0.025 270)",
                color: "oklch(65% 0.015 270)",
              }}
            >
              ₹2,499/year — Save 30% with annual plan
            </div>
          </div>

          <Button
            className="w-full h-12 text-base font-bold rounded-2xl border-0"
            style={{
              background:
                "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
            }}
            onClick={onUpgrade}
            data-ocid="premium.confirm_button"
          >
            <Crown size={16} className="mr-2" />
            Upgrade to Premium
          </Button>
          <button
            type="button"
            onClick={onClose}
            className="w-full mt-3 text-sm text-center py-2"
            style={{ color: "oklch(50% 0.015 270)" }}
            data-ocid="premium.cancel_button"
          >
            Maybe later
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
