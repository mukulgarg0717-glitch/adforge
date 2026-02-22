import { Check, X, Zap, Sparkles, Crown, Rocket, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Try AdForge with no commitment",
    icon: Zap,
    badge: null,
    highlight: false,
    features: [
      "3 ad generations (lifetime)",
      "All 5 social platforms",
      "Basic AI ad copy",
      "Copy to clipboard",
    ],
    missing: [
      "Generation history",
      "Custom tone settings",
      "Priority AI processing",
      "Email support",
    ],
    cta: "Current Plan",
    disabled: true,
  },
  {
    id: "plus",
    name: "Plus",
    price: "$19",
    period: "/month",
    description: "For solo creators and affiliate marketers",
    icon: Sparkles,
    badge: null,
    highlight: false,
    features: [
      "50 ad generations per month",
      "All 5 social platforms",
      "Enhanced conversion-focused copy",
      "Copy to clipboard",
      "Generation history (last 50)",
      "Email support",
    ],
    missing: [
      "Custom tone & brand voice",
      "Priority AI processing",
      "Bulk URL generation",
      "API access",
    ],
    cta: "Get Plus",
    disabled: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: "$39",
    period: "/month",
    description: "For serious marketers who need power",
    icon: Crown,
    badge: "Most Popular",
    highlight: true,
    features: [
      "200 ad generations per month",
      "All 5 social platforms",
      "Advanced high-converting copy",
      "Copy to clipboard",
      "Unlimited generation history",
      "Custom tone & brand voice",
      "Priority AI processing",
      "Priority email support",
    ],
    missing: [
      "Bulk URL generation",
      "API access",
    ],
    cta: "Get Premium",
    disabled: false,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "$99",
    period: "/month",
    description: "For agencies and high-volume teams",
    icon: Rocket,
    badge: "Best Value",
    highlight: false,
    features: [
      "Unlimited ad generations",
      "All 5 social platforms",
      "Premium conversion-optimized copy",
      "Copy to clipboard",
      "Unlimited generation history",
      "Custom tone & brand voice",
      "Priority AI processing",
      "Bulk URL generation (up to 20 at once)",
      "Full API access",
      "White-label exports",
      "Dedicated account manager",
      "24/7 priority support",
    ],
    missing: [],
    cta: "Get Enterprise",
    disabled: false,
  },
];

const testimonials = [
  {
    name: "Marcus J.",
    role: "Affiliate Marketer",
    text: "The Plus plan paid for itself in my first week. My Instagram CTR went up 3x after using AdForge.",
    stars: 5,
  },
  {
    name: "Sarah K.",
    role: "E-commerce Manager",
    text: "Premium is a no-brainer. I run 50+ products and the AI nails the copy every single time.",
    stars: 5,
  },
  {
    name: "Dave R.",
    role: "Digital Agency Owner",
    text: "We run the Enterprise plan for our whole team. The bulk generation and API access alone are worth $99/mo.",
    stars: 5,
  },
];

export default function Pricing() {
  const { toast } = useToast();

  const handleUpgrade = (planName: string) => {
    toast({
      title: `${planName} Plan Selected`,
      description: "Payment integration coming soon! We'll notify you when billing goes live.",
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
      <header className="mb-14 pt-8 text-center animate-in fade-in slide-in-from-top-4 duration-700">
        <Badge
          data-testid="badge-upgrade"
          className="mb-4 bg-primary/10 text-primary border-primary/30 font-bold tracking-widest text-xs uppercase px-4 py-1.5"
        >
          Pricing Plans
        </Badge>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-foreground mb-4 text-balance">
          Choose Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-primary">
            AdForge Plan
          </span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Start free, upgrade anytime. No hidden fees, cancel whenever you like.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <div
              key={plan.id}
              data-testid={`card-plan-${plan.id}`}
              className={`relative rounded-3xl border flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                plan.highlight
                  ? "border-primary bg-primary/5 shadow-[0_0_50px_0_rgba(212,175,55,0.2)]"
                  : plan.badge === "Best Value"
                  ? "border-primary/40 bg-card shadow-lg"
                  : "border-border bg-card shadow-sm hover:border-primary/30 hover:shadow-md"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <Badge
                    className={`px-4 py-1 text-xs font-bold tracking-wider uppercase whitespace-nowrap ${
                      plan.highlight
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/80 text-primary-foreground"
                    }`}
                  >
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <div className="p-6 pb-5 border-b border-border/50">
                <div
                  className={`inline-flex p-2.5 rounded-xl mb-3 ${
                    plan.highlight
                      ? "bg-primary text-primary-foreground shadow-[0_0_15px_0_rgba(212,175,55,0.4)]"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-display font-bold text-foreground mb-1">{plan.name}</h2>
                <p className="text-muted-foreground text-xs mb-4 leading-relaxed">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-extrabold text-primary">{plan.price}</span>
                  <span className="text-muted-foreground font-medium text-sm">{plan.period}</span>
                </div>
              </div>

              <div className="p-6 flex-1 space-y-2">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2.5 text-sm">
                    <div className="mt-0.5 flex-shrink-0 h-4 w-4 rounded-full bg-primary/15 flex items-center justify-center">
                      <Check className="h-2.5 w-2.5 text-primary" />
                    </div>
                    <span className="text-foreground/80 leading-snug">{feature}</span>
                  </div>
                ))}
                {plan.missing.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm opacity-40">
                    <div className="mt-0.5 flex-shrink-0 h-4 w-4 rounded-full bg-muted flex items-center justify-center">
                      <X className="h-2.5 w-2.5 text-muted-foreground" />
                    </div>
                    <span className="text-muted-foreground leading-snug line-through">{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-6 pt-0">
                <Button
                  data-testid={`button-upgrade-${plan.id}`}
                  className={`w-full h-11 font-bold text-sm rounded-xl transition-all duration-200 ${
                    plan.highlight
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-[0_0_20px_0_rgba(212,175,55,0.4)]"
                      : plan.disabled
                      ? "opacity-50 cursor-not-allowed border border-border bg-transparent text-muted-foreground"
                      : "border border-primary/40 bg-transparent text-primary hover:bg-primary/10 hover:border-primary"
                  }`}
                  disabled={plan.disabled}
                  onClick={() => !plan.disabled && handleUpgrade(plan.name)}
                >
                  {plan.cta}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <section className="mb-16 animate-in fade-in duration-700 delay-300 fill-mode-both">
        <h2 className="text-2xl font-display font-bold text-center text-foreground mb-8">
          What our users are{" "}
          <span className="text-primary">saying</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={i}
              data-testid={`card-testimonial-${i}`}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/75 text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div>
                <p className="font-bold text-foreground text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-primary/30 bg-primary/5 p-10 text-center animate-in fade-in duration-700 delay-500 fill-mode-both">
        <Crown className="h-10 w-10 text-primary mx-auto mb-4" />
        <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
          Ready to scale your ad game?
        </h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Join thousands of affiliates and marketers already generating high-converting ads with AdForge AI.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            data-testid="button-get-premium"
            className="h-12 px-8 rounded-xl font-bold text-base bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-[0_0_25px_0_rgba(212,175,55,0.4)] transition-all"
            onClick={() => handleUpgrade("Premium")}
          >
            <Crown className="h-5 w-5 mr-2" />
            Get Premium — $39/mo
          </Button>
          <Button
            data-testid="button-get-enterprise"
            className="h-12 px-8 rounded-xl font-bold text-base border border-primary/40 bg-transparent text-primary hover:bg-primary/10 transition-all"
            onClick={() => handleUpgrade("Enterprise")}
          >
            <Rocket className="h-5 w-5 mr-2" />
            Get Enterprise — $99/mo
          </Button>
        </div>
      </section>
    </div>
  );
}
