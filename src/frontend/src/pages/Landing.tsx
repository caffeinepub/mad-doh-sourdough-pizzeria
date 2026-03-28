import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Camera,
  Check,
  Crown,
  Link2,
  Shirt,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import AppHeader from "../components/AppHeader";

interface Props {
  isDark: boolean;
  toggleDark: () => void;
  onGetStarted: () => void;
  onShowPremium: () => void;
}

const features = [
  {
    icon: Camera,
    title: "Virtual Try-On",
    desc: "Upload your photo and see any outfit on your body instantly with AI.",
    gradient:
      "linear-gradient(135deg, oklch(52% 0.26 295 / 0.2), oklch(62% 0.24 340 / 0.2))",
  },
  {
    icon: Zap,
    title: "AI Body Mapping",
    desc: "Advanced AI preserves your face and body while fitting clothes perfectly.",
    gradient:
      "linear-gradient(135deg, oklch(62% 0.24 340 / 0.2), oklch(55% 0.22 25 / 0.2))",
  },
  {
    icon: Shirt,
    title: "1000+ Styles",
    desc: "Explore casual, formal, ethnic, streetwear and more from top brands.",
    gradient:
      "linear-gradient(135deg, oklch(52% 0.22 210 / 0.2), oklch(52% 0.26 295 / 0.2))",
  },
];

const steps = [
  {
    num: "01",
    title: "Upload Photo",
    desc: "Take a selfie or upload from gallery",
  },
  {
    num: "02",
    title: "Pick Outfit",
    desc: "Paste a shop link or choose from our collection",
  },
  {
    num: "03",
    title: "See the Magic",
    desc: "AI renders the outfit on you in seconds",
  },
];

const pricingFree = [
  "3 free try-ons per day",
  "Standard quality",
  "Basic styles library",
  "Save to gallery",
];
const pricingPro = [
  "Unlimited try-ons",
  "HD 4K quality render",
  "500+ premium styles",
  "Priority processing",
  "Exclusive collections",
];

export default function LandingPage({
  isDark,
  toggleDark,
  onGetStarted,
  onShowPremium,
}: Props) {
  return (
    <div>
      <AppHeader isDark={isDark} toggleDark={toggleDark} />

      {/* Hero */}
      <section className="relative px-5 pt-8 pb-10 overflow-hidden">
        {/* Ambient glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl pointer-events-none"
          style={{ background: "oklch(52% 0.26 295 / 0.12)" }}
        />
        <div
          className="absolute top-20 right-0 w-48 h-48 rounded-full blur-3xl pointer-events-none"
          style={{ background: "oklch(62% 0.24 340 / 0.1)" }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center relative z-10"
        >
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              background:
                "linear-gradient(135deg, oklch(52% 0.26 295 / 0.2), oklch(62% 0.24 340 / 0.2))",
              color: "oklch(68% 0.2 295)",
              border: "1px solid oklch(52% 0.26 295 / 0.3)",
            }}
          >
            <Sparkles size={11} />
            AI-Powered Virtual Try-On
          </div>

          <h1 className="text-4xl font-black text-foreground mb-2 leading-tight">
            Try Before
            <br />
            <span className="gradient-brand-text">You Buy</span>
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-xs mx-auto">
            See how any outfit looks on your body before ordering. Powered by
            advanced AI — results in under 5 seconds.
          </p>

          <div className="flex flex-col gap-3 max-w-xs mx-auto">
            <Button
              className="h-12 text-base font-bold rounded-2xl border-0 text-white animate-pulse-glow"
              style={{
                background:
                  "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
              }}
              onClick={onGetStarted}
              data-ocid="hero.primary_button"
            >
              Try Your First Outfit Free
              <ArrowRight size={16} className="ml-2" />
            </Button>
            <Button
              variant="outline"
              className="h-11 rounded-2xl text-sm font-medium"
              onClick={onShowPremium}
              data-ocid="hero.secondary_button"
            >
              <Crown
                size={14}
                className="mr-2"
                style={{ color: "oklch(72% 0.16 75)" }}
              />
              View Premium Plans
            </Button>
          </div>
        </motion.div>

        {/* Phone mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex justify-center"
        >
          <div
            className="animate-float relative w-64 rounded-3xl overflow-hidden"
            style={{
              border: "2px solid oklch(52% 0.26 295 / 0.4)",
              boxShadow:
                "0 0 40px oklch(52% 0.26 295 / 0.25), 0 20px 60px oklch(5% 0.02 270 / 0.6)",
            }}
          >
            <img
              src="/assets/generated/phone-mockup-hero.dim_600x800.png"
              alt="FitTry AI App Preview"
              className="w-full h-auto"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 60%, oklch(9.5% 0.012 270 / 0.6))",
              }}
            />
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center gap-8 mt-6"
        >
          {[
            { val: "50K+", label: "Try-ons" },
            { val: "1000+", label: "Styles" },
            { val: "<5s", label: "AI Speed" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-black text-lg gradient-brand-text">
                {s.val}
              </div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="px-5 py-8" data-ocid="howitworks.section">
        <h2 className="text-xl font-bold text-foreground mb-6 text-center">
          How It Works
        </h2>
        <div className="space-y-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-4 p-4 rounded-2xl border border-border/50"
              style={{ background: isDark ? "oklch(13% 0.014 270)" : "white" }}
            >
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
                  color: "white",
                }}
              >
                {step.num}
              </div>
              <div>
                <div className="font-semibold text-foreground text-sm">
                  {step.title}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {step.desc}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Key Features */}
      <section className="px-5 pb-8" data-ocid="features.section">
        <h2 className="text-xl font-bold text-foreground mb-5 text-center">
          Key Features
        </h2>
        <div className="space-y-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-4 p-4 rounded-2xl border border-border/50"
              style={{ background: isDark ? "oklch(13% 0.014 270)" : "white" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: f.gradient }}
              >
                <f.icon size={18} style={{ color: "oklch(68% 0.2 295)" }} />
              </div>
              <div>
                <div className="font-semibold text-foreground text-sm">
                  {f.title}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {f.desc}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* E-commerce Integration */}
      <section className="px-5 pb-8">
        <div
          className="rounded-3xl p-5 border border-border/50"
          style={{ background: isDark ? "oklch(13% 0.014 270)" : "white" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Link2 size={16} style={{ color: "oklch(62% 0.24 340)" }} />
            <h3 className="font-bold text-foreground text-sm">
              Shop & Try Instantly
            </h3>
          </div>
          <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
            Paste a product link from your favorite shopping app and try it on
            immediately.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { name: "Amazon", color: "oklch(65% 0.2 65)" },
              { name: "Myntra", color: "oklch(62% 0.24 340)" },
              { name: "Flipkart", color: "oklch(52% 0.22 255)" },
              { name: "Ajio", color: "oklch(55% 0.22 25)" },
            ].map((p) => (
              <span
                key={p.name}
                className="px-3 py-1 rounded-full text-xs font-bold border"
                style={{
                  color: p.color,
                  borderColor: `${p.color.slice(0, -1)} / 0.3)`,
                  background: `${p.color.slice(0, -1)} / 0.1)`,
                }}
              >
                {p.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-5 pb-8" data-ocid="pricing.section">
        <h2 className="text-xl font-bold text-foreground mb-5 text-center">
          Choose Your Plan
        </h2>
        <div className="space-y-3">
          {/* Free */}
          <div
            className="rounded-2xl p-4 border border-border/50"
            style={{ background: isDark ? "oklch(13% 0.014 270)" : "white" }}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-bold text-foreground">Free</div>
                <div className="text-xs text-muted-foreground">
                  Get started today
                </div>
              </div>
              <div className="text-2xl font-black text-foreground">₹0</div>
            </div>
            <div className="space-y-1.5">
              {pricingFree.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check size={13} style={{ color: "oklch(63% 0.17 145)" }} />
                  <span className="text-xs text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Premium */}
          <div
            className="rounded-2xl p-4 relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, oklch(52% 0.26 295 / 0.15), oklch(62% 0.24 340 / 0.15))",
              border: "1.5px solid oklch(52% 0.26 295 / 0.4)",
            }}
          >
            <div
              className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-xs font-bold"
              style={{
                background: "oklch(72% 0.16 75 / 0.2)",
                color: "oklch(72% 0.16 75)",
              }}
            >
              BEST VALUE
            </div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-bold text-foreground flex items-center gap-1.5">
                  <Crown size={13} style={{ color: "oklch(72% 0.16 75)" }} />
                  Premium
                </div>
                <div className="text-xs text-muted-foreground">
                  Unlimited everything
                </div>
              </div>
              <div>
                <span className="text-2xl font-black text-foreground">
                  ₹299
                </span>
                <span className="text-xs text-muted-foreground">/mo</span>
              </div>
            </div>
            <div className="space-y-1.5 mb-4">
              {pricingPro.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Star
                    size={11}
                    style={{ color: "oklch(72% 0.16 75)" }}
                    fill="oklch(72% 0.16 75)"
                  />
                  <span className="text-xs text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
            <Button
              className="w-full h-10 text-sm font-bold rounded-xl border-0 text-white"
              style={{
                background:
                  "linear-gradient(135deg, oklch(52% 0.26 295), oklch(62% 0.24 340))",
              }}
              onClick={onShowPremium}
              data-ocid="pricing.primary_button"
            >
              Get Premium
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-5 pb-24 pt-4 border-t border-border/30">
        <div className="text-center">
          <div className="font-bold gradient-brand-text mb-1">FitTry AI</div>
          <div className="text-xs text-muted-foreground mb-3">
            Try Before You Buy — Powered by AI
          </div>
          <div className="flex justify-center gap-4 text-xs text-muted-foreground mb-4">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Support</span>
          </div>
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
      </footer>
    </div>
  );
}
