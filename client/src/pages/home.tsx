import { useState } from "react";
import { Link2, Sparkles, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useGenerateAd } from "@/hooks/use-ads";
import { AdDisplay } from "@/components/ad-display";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertAdSchema } from "@shared/schema";

const formSchema = insertAdSchema.pick({ productLink: true }).extend({
  productLink: z.string().url("Please enter a valid HTTP/HTTPS URL"),
  agreedToTerms: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the Terms & Conditions to continue." }),
  }),
});

export default function Home() {
  const generateAdMutation = useGenerateAd();
  const [activeAd, setActiveAd] = useState<any>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productLink: "",
      agreedToTerms: false as unknown as true,
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setActiveAd(null);
    generateAdMutation.mutate(values, {
      onSuccess: (data) => {
        setActiveAd(data);
        form.reset();
      },
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 pb-24 max-w-6xl mx-auto flex flex-col">
      <header className="mb-12 md:mb-20 pt-8 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
          <Sparkles className="h-3.5 w-3.5" />
          AI-Powered Ad Generation
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-foreground text-balance">
          Transform links into <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-primary">
            high-converting ads
          </span>.
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl text-balance">
          Paste any product URL. Our AI instantly crafts compelling copy for Instagram, Facebook, YouTube Shorts, Pinterest, and Snapchat.
        </p>
      </header>

      <section className="mb-16 relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">
        <div className="bg-card rounded-3xl p-2 shadow-[0_0_30px_0_rgba(212,175,55,0.08)] border border-border max-w-3xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-2">
              <div className="flex flex-col sm:flex-row gap-2">
                <FormField
                  control={form.control}
                  name="productLink"
                  render={({ field }) => (
                    <FormItem className="flex-1 relative space-y-0">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/60 pointer-events-none">
                        <Link2 className="h-5 w-5" />
                      </div>
                      <FormControl>
                        <Input
                          data-testid="input-product-link"
                          placeholder="https://example.com/product"
                          className="h-14 sm:h-16 pl-12 pr-4 text-base md:text-lg rounded-2xl border-none bg-transparent shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/50 text-foreground"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button
                  data-testid="button-create-ads"
                  type="submit"
                  disabled={generateAdMutation.isPending}
                  className="h-14 sm:h-16 px-8 rounded-2xl text-base font-bold shadow-[0_0_20px_0_rgba(212,175,55,0.3)] hover:-translate-y-0.5 transition-all duration-200 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {generateAdMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      Create Ads
                    </>
                  )}
                </Button>
              </div>

              <FormField
                control={form.control}
                name="agreedToTerms"
                render={({ field }) => (
                  <FormItem className="px-3 pb-2">
                    <div className="flex items-center gap-2.5">
                      <FormControl>
                        <Checkbox
                          data-testid="checkbox-terms"
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                      </FormControl>
                      <FormLabel className="text-sm text-muted-foreground font-normal cursor-pointer select-none">
                        I agree to the{" "}
                        <a
                          href="/terms"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
                          data-testid="link-terms-inline"
                        >
                          Terms &amp; Conditions
                        </a>
                      </FormLabel>
                    </div>
                    <FormMessage className="text-xs pl-0.5" />
                  </FormItem>
                )}
              />
            </form>
          </Form>
          {form.formState.errors.productLink && (
            <div className="px-4 py-2 text-sm text-destructive font-medium">
              {form.formState.errors.productLink.message}
            </div>
          )}
        </div>

        {generateAdMutation.isPending && (
          <div className="mt-4 text-center text-sm font-medium text-primary/70 animate-pulse flex justify-center items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Analyzing product and crafting multi-platform copy...
          </div>
        )}
      </section>

      {activeAd && (
        <section className="flex-1">
          <AdDisplay ad={activeAd} />
        </section>
      )}

      {!activeAd && !generateAdMutation.isPending && (
        <section className="flex-1 flex items-center justify-center select-none animate-in fade-in duration-1000 delay-300 fill-mode-both">
          <div className="flex flex-col items-center gap-4 opacity-30">
            <div className="h-24 w-24 rounded-full border-2 border-dashed border-primary/40 flex items-center justify-center">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <p className="font-display font-bold text-primary">Paste a product link above</p>
          </div>
        </section>
      )}
    </div>
  );
}
