import { useState } from "react";
import { format } from "date-fns";
import { Link2, Clock, Inbox, ChevronRight } from "lucide-react";
import { useAds } from "@/hooks/use-ads";
import { AdDisplay } from "@/components/ad-display";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";

export default function History() {
  const { data: ads, isLoading, isError } = useAds();
  const [selectedAd, setSelectedAd] = useState<any>(null);

  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 max-w-6xl mx-auto">
      <header className="mb-10 animate-in fade-in slide-in-from-top-4 duration-500">
        <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-foreground">
          Generation History
        </h1>
        <p className="mt-2 text-muted-foreground text-lg">
          Browse your past promotional campaigns
        </p>
      </header>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="rounded-2xl border-border/50 shadow-sm overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <Skeleton className="h-5 w-3/4 rounded-full" />
                <Skeleton className="h-4 w-1/2 rounded-full" />
                <div className="pt-4 border-t border-border/50 flex justify-between">
                  <Skeleton className="h-4 w-20 rounded-full" />
                  <Skeleton className="h-4 w-4 rounded-full" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : isError ? (
        <div className="p-12 text-center bg-destructive/5 rounded-2xl border border-destructive/10 text-destructive">
          <p className="font-medium">Failed to load history. Please refresh the page.</p>
        </div>
      ) : !ads || ads.length === 0 ? (
        <div className="p-16 text-center border-2 border-dashed border-border/60 rounded-3xl flex flex-col items-center justify-center">
          <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Inbox className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-display font-semibold text-foreground mb-2">No history yet</h3>
          <p className="text-muted-foreground">Generate your first ad to see it here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {ads.map((ad) => (
            <Dialog key={ad.id}>
              <DialogTrigger asChild>
                <Card 
                  className="group cursor-pointer rounded-2xl border-border/50 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden bg-card"
                  onClick={() => setSelectedAd(ad)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="mt-0.5 bg-primary/10 text-primary p-2 rounded-lg">
                        <Link2 className="h-4 w-4" />
                      </div>
                      <div className="overflow-hidden">
                        <h4 className="font-semibold text-foreground truncate" title={ad.productLink}>
                          {ad.productLink.replace(/^https?:\/\/(www\.)?/, '')}
                        </h4>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                          <Clock className="h-3 w-3 mr-1" />
                          {ad.createdAt ? format(new Date(ad.createdAt), "MMM d, yyyy 'at' h:mm a") : 'Unknown date'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-border/50 flex items-center justify-between text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors">
                      <span>View Content</span>
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
              
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 gap-0 border-border/50 rounded-2xl">
                <DialogTitle className="sr-only">Ad Content Details</DialogTitle>
                <div className="p-6 sm:p-8">
                  {selectedAd && <AdDisplay ad={selectedAd} />}
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      )}
    </div>
  );
}
