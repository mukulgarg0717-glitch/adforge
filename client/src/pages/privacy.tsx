import { ShieldCheck } from "lucide-react";

export default function Privacy() {
  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 pb-24 max-w-4xl mx-auto">
      <header className="mb-10 pt-8 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
          <ShieldCheck className="h-3.5 w-3.5" />
          Legal
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight text-foreground">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: 2026</p>
      </header>

      <div className="bg-card border border-border rounded-3xl p-8 md:p-10 space-y-8 text-foreground animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">

        <section>
          <p className="text-muted-foreground leading-relaxed">
            At <strong className="text-foreground">AdForge</strong>, we are committed to protecting your privacy.
            This Privacy Policy explains how we collect, use, and safeguard your information when you use our platform.
            By using AdForge, you agree to the collection and use of information in accordance with this policy.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">1. Information We Collect</h2>
          <p className="text-muted-foreground leading-relaxed mb-3">
            We collect the minimum information necessary to provide the service:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm leading-relaxed pl-2">
            <li><strong className="text-foreground">Product URLs</strong> — the links you submit to generate ads.</li>
            <li><strong className="text-foreground">Generated ad content</strong> — stored so you can access your history.</li>
            <li><strong className="text-foreground">Usage data</strong> — generation counts tied to your account plan.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">2. How We Use Your Information</h2>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm leading-relaxed pl-2">
            <li>To generate AI-powered ad copy via our integrated OpenAI models.</li>
            <li>To store and display your generation history.</li>
            <li>To enforce plan limits (free, pro, enterprise).</li>
            <li>To improve and maintain the AdForge platform.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">3. AI & Third-Party Services</h2>
          <p className="text-muted-foreground leading-relaxed">
            AdForge uses OpenAI's API to generate ad content. When you submit a product URL, it is sent to OpenAI
            for processing. Please review{" "}
            <a
              href="https://openai.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
            >
              OpenAI's Privacy Policy
            </a>{" "}
            to understand how they handle data. We do not sell your data to any third party.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">4. Data Storage & Security</h2>
          <p className="text-muted-foreground leading-relaxed">
            Your data is stored in a secured database. We implement industry-standard measures to protect your
            information from unauthorized access, alteration, or disclosure. No method of transmission or storage
            is 100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">5. Data Retention</h2>
          <p className="text-muted-foreground leading-relaxed">
            We retain your generated ad history for as long as your account is active or as needed to provide the
            service. You may contact us to request deletion of your data at any time.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">6. Cookies</h2>
          <p className="text-muted-foreground leading-relaxed">
            AdForge may use minimal session cookies to maintain application state. We do not use tracking or
            advertising cookies. You can instruct your browser to refuse all cookies, though some parts of the
            service may not function properly as a result.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">7. Your Rights</h2>
          <p className="text-muted-foreground leading-relaxed mb-3">
            Depending on your location, you may have the right to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm leading-relaxed pl-2">
            <li>Access the personal data we hold about you.</li>
            <li>Request correction of inaccurate data.</li>
            <li>Request deletion of your data.</li>
            <li>Object to or restrict our use of your data.</li>
          </ul>
          <p className="text-muted-foreground leading-relaxed mt-3">
            To exercise any of these rights, please contact us through the AdForge platform.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">8. Children's Privacy</h2>
          <p className="text-muted-foreground leading-relaxed">
            AdForge is not intended for use by anyone under the age of 13. We do not knowingly collect personal
            information from children. If you believe a child has provided us with personal information, please
            contact us immediately.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">9. Changes to This Policy</h2>
          <p className="text-muted-foreground leading-relaxed">
            We may update this Privacy Policy from time to time. We will notify users of significant changes by
            updating the date at the top of this page. Continued use of the service after changes are posted
            constitutes acceptance of the revised policy.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display font-bold text-foreground mb-3">10. Contact</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have any questions or concerns about this Privacy Policy, please reach out through the AdForge platform.
          </p>
        </section>

        <div className="pt-4 border-t border-border text-xs text-muted-foreground">
          © 2026 AdForge. All Rights Reserved.
        </div>
      </div>
    </div>
  );
}
