import { ScrollText } from "lucide-react";

export default function Terms() {
  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 pb-24 max-w-4xl mx-auto">
      <header className="mb-10 pt-8 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
          <ScrollText className="h-3.5 w-3.5" />
          Legal
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight text-foreground">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: 2026</p>
      </header>

      <div className="bg-card border border-border rounded-3xl p-8 md:p-10 space-y-8 text-foreground animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">

        <section>
          <p className="text-muted-foreground leading-relaxed">
            All content, software, AI models, workflows, and services provided by{" "}
            <strong className="text-foreground">AdForge</strong> are the exclusive property of{" "}
            <strong className="text-foreground">AdForge</strong>. All Rights Reserved.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            By accessing or using AdForge, you agree to be bound by these Terms &amp; Conditions. If you do not agree
            to all terms, you may not access or use the service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">2. Use of Service</h2>
          <p className="text-muted-foreground leading-relaxed">
            AdForge grants you a limited, non-exclusive, non-transferable license to use the service for lawful
            purposes only. You agree not to misuse the platform, attempt to reverse-engineer its AI models or
            workflows, or use it to generate content that is deceptive, harmful, or violates any applicable law.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">3. Intellectual Property</h2>
          <p className="text-muted-foreground leading-relaxed">
            All software, AI models, branding, designs, and generated outputs facilitated by AdForge remain the
            intellectual property of AdForge unless explicitly stated otherwise. You retain ownership of the product
            links and content you provide as inputs.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">4. AI-Generated Content</h2>
          <p className="text-muted-foreground leading-relaxed">
            AdForge uses AI to generate advertising copy. We do not guarantee the accuracy, legality, or performance
            of any generated content. You are solely responsible for reviewing generated ads before publishing them
            on any platform and for ensuring compliance with each platform's advertising policies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">5. Subscription &amp; Billing</h2>
          <p className="text-muted-foreground leading-relaxed">
            Free plan users are limited to 3 generations. Paid plans are billed as described on the Pricing page.
            All fees are non-refundable unless required by applicable law. AdForge reserves the right to change
            pricing at any time with reasonable notice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">6. Limitation of Liability</h2>
          <p className="text-muted-foreground leading-relaxed">
            To the maximum extent permitted by law, AdForge shall not be liable for any indirect, incidental,
            special, consequential, or punitive damages arising from your use of the service, including but not
            limited to loss of revenue or data.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">7. Privacy</h2>
          <p className="text-muted-foreground leading-relaxed">
            Your use of AdForge is also governed by our{" "}
            <a
              href="/privacy"
              className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
            >
              Privacy Policy
            </a>
            . By using the service, you consent to the collection and use of your information as described therein.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">8. Modifications</h2>
          <p className="text-muted-foreground leading-relaxed">
            AdForge reserves the right to update these Terms at any time. Continued use of the service after changes
            are posted constitutes acceptance of the revised Terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">9. Governing Law</h2>
          <p className="text-muted-foreground leading-relaxed">
            These Terms shall be governed by and construed in accordance with applicable law. Any disputes shall be
            resolved in the appropriate jurisdiction.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">10. Contact</h2>
          <p className="text-muted-foreground leading-relaxed">
            For questions about these Terms, please reach out through the AdForge platform.
          </p>
        </section>

        <div className="pt-4 border-t border-border text-xs text-muted-foreground">
          © 2026 AdForge. All Rights Reserved.
        </div>
      </div>
    </div>
  );
}
