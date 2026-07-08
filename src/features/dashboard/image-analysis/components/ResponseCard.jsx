import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Sparkles, Copy, Share2, Clock, ClipboardEdit, Loader2, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

const ResponseCard = ({ status, responseText }) => {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const handleCopy = () => {
    if (responseText && status === "success") {
      navigator.clipboard.writeText(responseText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = () => {
    if (status === "success") {
      if (navigator.share) {
        navigator.share({
          title: "AI Vision Analysis",
          text: responseText,
          url: window.location.href,
        }).catch(console.error);
      } else {
        navigator.clipboard.writeText(window.location.href);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }
    }
  };

  return (
    <Card className="min-h-[400px] flex flex-col">
      {/* Header section */}
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-primary w-6 h-6 animate-pulse" />
          AI Response
        </CardTitle>

        {status === "success" && (
          <div className="flex gap-sm">
            <Button
              variant="ghost"
              size="icon" onClick={handleCopy}
              className="relative"
              title="Copy response"
            >
              {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
              {copied && (
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded shadow-md whitespace-nowrap">
                  Copied!
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon" onClick={handleShare}
              className="p-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer relative group"
              title="Share response"
            >
              {shared ? <Check className="w-5 h-5 text-green-600" /> : <Share2 className="w-5 h-5" />}
              {shared && (
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded shadow-md whitespace-nowrap">
                  Link copied!
                </span>
              )}
            </Button>
          </div>
        )}
      </CardHeader>

      {/* AI Feedback Chip / Badge */}
      <div className="flex flex-wrap gap-sm mb-lg">
        {status === "idle" && (
          <Badge variant="secondary">            <Clock className="w-3.5 h-3.5" />
            Waiting for analysis
          </Badge>
        )}
        {status === "loading" && (
          <span className="px-md py-xs bg-primary/10 text-primary rounded-full text-label-sm font-label-sm flex items-center gap-xs font-semibold animate-pulse">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            Analyzing image...
          </span>
        )}
        {status === "success" && (
          <span className="px-md py-xs bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300 rounded-full text-label-sm font-label-sm flex items-center gap-xs font-semibold">
            <Check className="w-3.5 h-3.5" />
            Analysis completed
          </span>
        )}
      </div>

      {/* Scrollable Container */}
      <CardContent
        className="
    flex-1
    bg-surface-container-low
    rounded-xl
    p-6
    overflow-y-auto
    min-h-[250px]
  "
      >        {status === "idle" && (
        <div className="text-on-surface-variant text-center my-auto space-y-md">
          <ClipboardEdit className="w-12 h-12 opacity-20 mx-auto" />
          <p className="font-body-md text-body-md">
            No response yet. Click "Analyze Image" to start the process.
          </p>
        </div>
      )}

        {status === "loading" && (
          <div className="my-auto w-full space-y-md">
            <div className="flex items-center gap-sm mb-md animate-pulse">
              <div className="h-3 w-3 bg-primary rounded-full"></div>
              <p className="font-label-md text-label-md text-primary font-semibold">
                Generating insights...
              </p>
            </div>
            <div className="space-y-md">
              <div className="h-4 bg-outline-variant rounded w-3/4 animate-pulse"></div>
              <div className="h-4 bg-outline-variant rounded w-full animate-pulse"></div>
              <div className="h-4 bg-outline-variant rounded w-5/6 animate-pulse"></div>
            </div>
          </div>
        )}

        {status === "success" && (
          <div className="prose prose-sm max-w-none text-on-surface dark:text-foreground">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {responseText}
            </ReactMarkdown>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ResponseCard;
