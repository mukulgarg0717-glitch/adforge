import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type GenerateAdRequest } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useAds() {
  return useQuery({
    queryKey: [api.ads.list.path],
    queryFn: async () => {
      const res = await fetch(api.ads.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch ads history");
      const data = await res.json();
      return api.ads.list.responses[200].parse(data);
    },
  });
}

export function useGenerateAd() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: GenerateAdRequest) => {
      const validated = api.ads.generate.input.parse(data);
      const res = await fetch(api.ads.generate.path, {
        method: api.ads.generate.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const errorData = await res.json();
          const error = api.ads.generate.responses[400].parse(errorData);
          throw new Error(error.message);
        }
        throw new Error("Failed to generate ad. Please try again.");
      }
      
      const responseData = await res.json();
      return api.ads.generate.responses[200].parse(responseData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.ads.list.path] });
      toast({
        title: "Ads generated successfully",
        description: "Your promotional content is ready to use.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Generation failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}
