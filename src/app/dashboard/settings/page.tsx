
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, HelpCircle, Info, ExternalLink, Shield, Code2 } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-headline font-bold text-indigo-dark">Settings & Help</h2>
        <p className="text-muted-foreground mt-1">Manage your preferences and learn how to export your project.</p>
      </div>

      <div className="grid gap-6">
        {/* Download Instructions */}
        <Card className="border-none shadow-xl shadow-indigo/5 bg-white border-l-4 border-l-indigo">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-indigo/10 flex items-center justify-center text-indigo">
                <Code2 className="size-5" />
              </div>
              <div>
                <CardTitle className="text-lg font-headline font-bold">How to Export Your Code</CardTitle>
                <CardDescription>Follow these steps to download your project ZIP</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6">
              <div className="flex gap-4 items-start">
                <div className="size-8 rounded-full bg-indigo text-white flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 shadow-md shadow-indigo/20">1</div>
                <div>
                  <p className="font-bold text-indigo-dark">Find the Code Icon</p>
                  <p className="text-sm text-indigo-dark/70">In the very top-right corner of the browser window (the dark header bar), look for the <strong>{`</>`} (Code)</strong> icon. It is located just to the left of the blue "Publish" button.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="size-8 rounded-full bg-indigo text-white flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 shadow-md shadow-indigo/20">2</div>
                <div>
                  <p className="font-bold text-indigo-dark">Open the Code Panel</p>
                  <p className="text-sm text-indigo-dark/70">Clicking the <strong>{`</>`} icon</strong> will open a panel showing all your source files.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="size-8 rounded-full bg-indigo text-white flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 shadow-md shadow-indigo/20">3</div>
                <div>
                  <p className="font-bold text-indigo-dark">Click Download</p>
                  <p className="text-sm text-indigo-dark/70">Inside that panel, look for a <strong>"Download"</strong> or <strong>"Export ZIP"</strong> button. This will download everything: your components, AI flows, and configuration.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Platform Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-none shadow-md bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Shield className="size-4 text-emerald-500" />
                Data Privacy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All patient data shown in this prototype is simulated and adheres to ABDM sandbox guidelines. No real PII is stored or processed.
              </p>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-md bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Info className="size-4 text-cerulean" />
                AI Model Version
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Currently running on Gemini 2.5 Flash with specialized medical fine-tuning for diagnostic accuracy.
              </p>
            </CardContent>
          </Card>
        </div>

        <Button variant="outline" className="w-full h-12 rounded-xl border-indigo/20 text-indigo font-bold">
          <HelpCircle className="size-4 mr-2" />
          Visit Developer Documentation
          <ExternalLink className="size-3 ml-2" />
        </Button>
      </div>
    </div>
  );
}
