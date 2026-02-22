import { useState } from "react";
import { Check, Copy, Instagram, Facebook, Youtube, Pin, Ghost } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Ad } from "@shared/schema";

interface AdDisplayProps {
  ad: Ad;
}

const platformConfig = [
  { id: "instagram", label: "Instagram", icon: Instagram, color: "from-pink-500 to-purple-600" },
  { id: "facebook", label: "Facebook", icon: Facebook, color: "from-blue-500 to-blue-700" },
  { id: "youtube", label: "YouTube", icon: Youtube, color: "from-red-500 to-red-700" },
  { id: "pinterest", label: "Pinterest", icon: Pin, color: "from-red-400 to-red-600" },
  { id: "snapchat", label: "Snapchat", icon: Ghost, color: "from-yellow-400 to-yellow-500" },
];

export function AdDisplay({ ad }: AdDisplayProps) {
  const { toast } = useToast();
  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  const platforms = platformConfig.map((p) => ({
    ...p,
    content: ad[p.id as keyof typeof ad] as string,
  }));

  const copyToClipboard = async (text: string, tab: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTab(tab);
      toast({
        title: "Copied to clipboard",
        description: "The ad copy has been saved to your clipboard.",
      });
      setTimeout(() => setCopiedTab(null), 2000);
    } catch {
      toast({
        title: "Failed to copy",
        description: "Please try selecting the text manually.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-display font-bold text-foreground">Your Generated Ads</h3>
          <p className="text-muted-foreground text-sm mt-1 truncate max-w-md">
            Source: {ad.productLink}
          </p>
        </div>
        <div className="flex-shrink-0 h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <span className="text-primary font-bold text-sm">5</span>
        </div>
      </div>

      <Tabs defaultValue="instagram" className="w-full">
        <TabsList
          data-testid="tabs-platforms"
          className="w-full h-auto p-1.5 bg-card border border-border rounded-2xl flex flex-wrap justify-start gap-1"
        >
          {platforms.map((platform) => (
            <TabsTrigger
              key={platform.id}
              value={platform.id}
              data-testid={`tab-${platform.id}`}
              className="flex-1 min-w-[100px] rounded-xl py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-[0_0_15px_0_rgba(212,175,55,0.3)] transition-all text-muted-foreground"
            >
              <div className="flex items-center gap-2 justify-center">
                <platform.icon className="h-4 w-4" />
                <span className="font-semibold text-xs sm:text-sm">{platform.label}</span>
              </div>
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-4">
          {platforms.map((platform) => (
            <TabsContent key={platform.id} value={platform.id} className="focus-visible:outline-none">
              <Card className="border-border bg-card overflow-hidden shadow-[0_0_25px_0_rgba(212,175,55,0.05)]">
                <div className="border-b border-border px-6 py-4 flex items-center justify-between bg-card">
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${platform.color} flex items-center justify-center`}>
                      <platform.icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-sm font-bold text-foreground">
                      {platform.label} Ad Copy
                    </span>
                  </div>
                  <Button
                    data-testid={`button-copy-${platform.id}`}
                    variant="ghost"
                    size="sm"
                    className="h-8 px-3 rounded-lg text-xs font-semibold border border-border hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all text-muted-foreground"
                    onClick={() => copyToClipboard(platform.content, platform.id)}
                  >
                    {copiedTab === platform.id ? (
                      <span className="flex items-center text-primary">
                        <Check className="h-3.5 w-3.5 mr-1.5" /> Copied!
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <Copy className="h-3.5 w-3.5 mr-1.5" /> Copy
                      </span>
                    )}
                  </Button>
                </div>
                <CardContent className="p-6">
                  <div className="whitespace-pre-wrap font-sans text-foreground/80 leading-relaxed text-sm md:text-base">
                    {platform.content}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </div>
  );
}
