"use client";
import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import CodeDisplay from "@/components/code-display";
import { UsageTimeline } from "@/components/usage-timeline";
import { GithubActionMarkdownCode } from "@/lib/github-action-markdown-code";
import { usageSteps } from "@/lib/usage-steps";

const { username, workflow, version } = usageSteps;

export default function UsagePage() {
  const [copied, setCopied] = useState(false);
  const [download, setDownload] = useState(false);
  const [copied1, setCopied1] = useState(false);
  const [copied2, setCopied2] = useState(false);
  const { toast } = useToast();

  const dynamicStatsLink = version.fixed.text;
  const onCopyDynamicStatsLink = () => {
    navigator.clipboard.writeText(dynamicStatsLink);
    setCopied1(true);
    toast({
      title: "Link Copied to Clipboard",
      duration: 2000,
    });
    setTimeout(() => {
      setCopied1(false);
    }, 1000);
  };

  const variableStatsLink = version.variable.text;
  const onCopyStaticStatsLink = () => {
    navigator.clipboard.writeText(variableStatsLink);
    setCopied2(true);
    toast({
      title: "Link Copied to Clipboard",
      duration: 2000,
    });
    setTimeout(() => {
      setCopied2(false);
    }, 1000);
  };

  const handleDownload = async () => {
    const blob = new Blob([GithubActionMarkdownCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dsaStats.yml`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownload(true);
    toast({
      title: "Added to Download",
      duration: 2000,
    });
    setTimeout(() => {
      setDownload(false);
    }, 1500);
  };
  const handleCopy = async () => {
    navigator.clipboard.writeText(GithubActionMarkdownCode);
    setCopied(true);
    toast({
      title: "Code Copied to Clipboard",
      duration: 2000,
    });
    setTimeout(() => {
      setCopied(false);
    }, 1000);
  };

  const Steps = [
    {
      title: "Step 1",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm font-normal mb-8">
            <span className="font-bold text-xl">{username.name}</span>
            <br />
            {username.text}
          </p>
        </div>
      ),
    },
    {
      title: "Step 2",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm font-normal mb-8">
            <span className="font-bold text-xl">{workflow.name}</span>
            <br />
            {workflow.text}
          </p>
          <ol className="list-decimal ml-4 mb-4">
            {workflow.directions.map((direction) => (
              <li className="mb-2" key={direction.name}>
                <strong>{`${direction.name}:`}</strong>
                <p className="text-base font-normal ml-0">{direction.text}</p>
                {direction.afterCode && (
                  <>
                    {/* <CodeDisplay
                        fileName="GitHub Actions Workflow Markdown"
                        language="markdown"
                        code={GithubActionMarkdownCode}
                        name="dsaStats"
                        extension="yml"
                      /> */}
                    <div className="flex justify-between items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-2xl">
                      <span className="min-w-0 text-base sm:text-xl font-medium text-gray-600 dark:text-gray-300">
                        GitHub Action YAML File
                      </span>
                      <div className="flex shrink-0 space-x-2">
                        <Button
                          onClick={handleCopy}
                          className="size-11 p-0 sm:size-10 rounded-md transition-colors"
                          aria-label="Copy code to clipboard"
                        >
                          {copied ? (
                            <Check className="w-5 h-5" />
                          ) : (
                            <Copy className="w-5 h-5" />
                          )}
                        </Button>
                        <Button
                          onClick={handleDownload}
                          className="size-11 p-0 sm:size-10 rounded-md transition-colors"
                          aria-label="Download code as file"
                        >
                          {download ? (
                            <Check className="w-5 h-5" />
                          ) : (
                            <Download className="w-5 h-5" />
                          )}
                        </Button>
                      </div>
                    </div>
                    <p className="text-base font-normal ml-0">
                      {direction.afterCode}
                    </p>
                  </>
                )}
              </li>
            ))}
          </ol>
        </div>
      ),
    },
    {
      title: "Step 3",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm font-normal mb-8">
            <span className="font-bold text-xl">{version.name}</span>
            <br />
            {version.text}
          </p>
          <div className="flex flex-col p-0 w-full">
            <div className="p-0 overflow-hidden">
              <div className="p-0">
                <Label className="uppercase text-xs font-bold text-brand">
                  {version.fixed.name}
                </Label>
                <div className="flex items-center mt-2 gap-x-2">
                  <Input
                    className="bg-zinc-300/50 border-0 focus-visible:ring-0 text-black focus-visible:ring-offset-0"
                    value={dynamicStatsLink}
                    readOnly
                  />
                  <Button
                    onClick={onCopyDynamicStatsLink}
                    size="icon"
                    className="shrink-0 size-11 sm:size-10"
                    aria-label="Copy fixed size link to clipboard"
                  >
                    {copied1 ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
              <div className="px-0">
                <Label className="uppercase text-xs font-bold text-brand">
                  {version.variable.name}
                </Label>
                <div className="flex items-center mt-2 gap-x-2">
                  <Input
                    className="bg-zinc-300/50 border-0 focus-visible:ring-0 text-black focus-visible:ring-offset-0"
                    value={variableStatsLink}
                    readOnly
                  />
                  <Button
                    onClick={onCopyStaticStatsLink}
                    size="icon"
                    className="shrink-0 size-11 sm:size-10"
                    aria-label="Copy variable size link to clipboard"
                  >
                    {copied2 ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];
  return (
    <main className="container items-center justify-center mx-auto mt-4 shadow-sm rounded-2xl mb-4 pb-4">
      <UsageTimeline data={Steps} />
    </main>
  );
}
