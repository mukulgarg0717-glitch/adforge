import { Check, Zap, Crown, Rocket, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Perfect for trying out AdForge",
    icon: Zap,
    badge: null,
    features: [
      "5 ad generations per month",
      "All 5 social platforms",
      "Basic ad copy",
      "Copy to clipboard",
      "Generation history (last 10)",
    ],
    limitations: [
      "No bulk generation",
      "No priority support",
      "No custom tone settings",
    ],
    cta: "Current Plan",
    ctaVariant: "outline" as const,
    disabled: true,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "For creators and marketers who need more power",
    icon: Crown,
    badge: "Most Popular",
    features: [
      "200 ad generations per month",
      "All 5 social platforms",
      "Advanced high-converting copy",
      "Copy to clipboard",
      "Unlimited history",
      "Custom tone & brand voice",
      "Priority AI processing",
      "Email support",
    ],
    limitations: [],
    cta: "Upgrade to Pro",
    ctaVariant: "default" as const,
    disabled: false,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "$79",
    period: "/month",
    description: "For agencies and power users at scale",
    icon: Rocket,
    badge: "Best Value",
    features: [
      "Unlimited ad generations",
      "All 5 social platforms",
      "Premium conversion-optimized copy",
      "Copy to clipboard",
      "Unlimited history",
      "Custom tone & brand voice",
      "Bulk URL processing",
      "API access",
      "White-label exports",
      "Dedicated account manager",
      "24/7 priority support",
    ],
    limitations: [],
    cta: "Get Enterprise",
    ctaVariant: "default" as const,
    disabled: false,
  },
];

const testimonials = [
  {
    name: "Marcus J.",
    role: "Affiliate Marketer",
    text: "AdForge Pro tripled my ad click-through rates. The AI knows exactly what converts on each platform.",
    stars: 5,
  },
  {
    name: "Sarah K.",
    role: "E-commerce Manager",
    text: "I manage 50+ products and the Enterprise plan saves me hours every week. Absolutely worth every penny.",
    stars: 5,
  },
  {
    name: "Dave R.",
    role: "Digital Agency Owner",
    text: "We onboarded our entire team onto Enterprise. The API access alone is a game-changer for our workflow.",
    stars: 5,
  },
];

export default function Pricing() {
  const { toast } = useToast();

  const handleUpgrade = (planName: string) => {
    toast({
      title: `${planName} Plan`,
      description: "Payment integration coming soon! We'll notify you when billing is live.",
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
      <header className="mb-14 pt-8 text-center animate-in fade-in slide-in-from-top-4 duration-700">
        <Badge
          data-testid="badge-upgrade"
          className="mb-4 bg-primary/10 text-primary border-primary/30 font-semibold tracking-widest text-xs uppercase px-4 py-1.5"
        >
          Upgrade Your Plan
        </Badge>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-foreground mb-4 text-balance">
          Simple, Transparent{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-300">
            Pricing
          </span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Start free, scale as you grow. No hidden fees, no surprises. Cancel anytime.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isPopular = plan.badge === "Most Popular";
          const isBestValue = plan.badge === "Best Value";

          return (
            <div
              key={plan.id}
              data-testid={`card-plan-${plan.id}`}
              className={`relative rounded-3xl border flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                isPopular
                  ? "border-primary bg-primary/5 shadow-[0_0_40px_0_rgba(212,175,55,0.2)]"
                  : isBestValue
                  ? "border-primary/40 bg-card shadow-lg"
                  : "border-border bg-card shadow-sm hover:border-primary/30"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <Badge
                    className={`px-4 py-1 text-xs font-bold tracking-wider uppercase ${
                      isPopular
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/80 text-primary-foreground"
                    }`}
                  >
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <div className="p-8 pb-6 border-b border-border/50">
                <div
                  className={`inline-flex p-3 rounded-2xl mb-4 ${
                    isPopular ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-1">{plan.name}</h2>
                <p className="text-muted-foreground text-sm mb-5">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-display font-extrabold text-primary">{plan.price}</span>
                  <span className="text-muted-foreground font-medium">{plan.period}</span>
                </div>
              </div>

              <div className="p-8 flex-1">
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <div className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-primary/15 flex items-center justify-center">
                        <Check className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 pt-0">
                <Button
                  data-testid={`button-upgrade-${plan.id}`}
                  variant={plan.ctaVariant}
                  className={`w-full h-12 font-semibold text-base rounded-xl transition-all duration-200 ${
                    isPopular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-primary/30"
                      : plan.disabled
                      ? "opacity-60 cursor-not-allowed"
                      : "border-primary/40 text-primary hover:bg-primary/10"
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
          Trusted by{" "}
          <span className="text-primary">thousands of marketers</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              data-testid={`card-testimonial-${i}`}
              className="bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-colors"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div>
                <p className="font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-primary/30 bg-primary/5 p-10 text-center animate-in fade-in duration-700 delay-500 fill-mode-both">
        <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
          Ready to scale your ad game?
        </h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Join thousands of affiliates and marketers already generating high-converting ads with AdForge.
        </p>
        <Button
          data-testid="button-get-started"
          className="h-12 px-8 rounded-xl font-semibold text-base bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-primary/30 transition-all"
          onClick={() => handleUpgrade("Pro")}
        >
          <Crown className="h-5 w-5 mr-2" />
          Start with Pro Today
        </Button>
      </section>
    </div>
  );
}
