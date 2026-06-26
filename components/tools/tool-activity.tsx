"use client";

import * as React from "react";
import { Star } from "lucide-react";

import { useToolUsage } from "@/lib/hooks/use-tool-usage";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ToolActivity({ slug }: { slug: string }) {
  const { recordToolUse, toggleFavorite, isFavorite } = useToolUsage();
  const favorite = isFavorite(slug);

  React.useEffect(() => {
    recordToolUse(slug);
  }, [recordToolUse, slug]);

  return (
    <Button
      size="sm"
      variant="secondary"
      onClick={() => toggleFavorite(slug)}
      aria-pressed={favorite}
      title={favorite ? "取消收藏" : "收藏工具"}
      className={cn(favorite && "border-accent/40 bg-accent-soft text-fg")}
    >
      <Star className={cn("size-4", favorite && "fill-accent text-accent")} />
      <span className="hidden sm:inline">{favorite ? "已收藏" : "收藏"}</span>
    </Button>
  );
}
