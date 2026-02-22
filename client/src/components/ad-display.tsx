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

export function AdDisplay({ ad }: AdDisplayProps) {
  const { toast } = useToast();
  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  const copyToClipboard = async (text: string, tab: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTab(tab);
      toast({
        title: "Copied to clipboard",
        description: "The ad copy has been saved to your clipboard.",
      });
      setTimeout(() => setCopiedTab(null), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try selecting the text manually.",
        variant: "destructive",
      });
    }
  };

  const platforms = [
    { id: "instagram", label: "Instagram", icon: Instagram, content: ad.instagram },
    { id: "facebook", label: "Facebook", icon: Facebook, content: ad.facebook },
    { id: "youtube", label: "YouTube Shorts", icon: Youtube, content: ad.youtube },
    { id: "pinterest", label: "Pinterest", icon: Pin, content: ad.pinterest },
    { id: "snapchat", label: "Snapchat", icon: Ghost, content: ad.snapchat },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6">
        <h3 className="text-2xl font-display font-bold">Your Generated Ads</h3>
        <p className="text-muted-foreground text-sm mt-1 truncate max-w-md">Source: {ad.productLink}</p>
      </div>

      <Tabs defaultValue="instagram" className="w-full">
        <TabsList className="w-full h-auto p-1.5 bg-muted/50 backdrop-blur-md rounded-2xl flex flex-wrap justify-start gap-1">
          {platforms.map((platform) => (
            <TabsTrigger 
              key={platform.id} 
              value={platform.id}
              className="flex-1 min-w-[120px] rounded-xl py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm data-[state=active]:text-primary transition-all"
            >
              <div className="flex items-center gap-2">
                <platform.icon className="h-4 w-4" />
                <span className="font-medium">{platform.label}</span>
              </div>
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-6">
          {platforms.map((platform) => (
            <TabsContent key={platform.id} value={platform.id} className="focus-visible:outline-none">
              <Card className="border-border/50 shadow-sm overflow-hidden bg-background">
                <div className="bg-muted/30 border-b border-border/50 px-6 py-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                    <platform.icon className="h-4 w-4" />
                    {platform.label} Copy
                  </span>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="h-8 px-3 rounded-lg text-xs font-medium hover:bg-muted"
                    onClick={() => copyToClipboard(platform.content, platform.id)}
                  >
                    {copiedTab === platform.id ? (
                      <span className="flex items-center text-green-600 dark:text-green-500">
                        <Check className="h-3.5 w-3.5 mr-1.5" /> Copied
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <Copy className="h-3.5 w-3.5 mr-1.5" /> Copy Text
                      </span>
                    )}
                  </Button>
                </div>
                <CardContent className="p-6">
                  <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none whitespace-pre-wrap font-sans text-foreground/90 leading-relaxed">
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
