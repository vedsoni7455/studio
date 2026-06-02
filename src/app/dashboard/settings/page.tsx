"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, HelpCircle, Info, ExternalLink, Shield } from "lucide-react";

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
                <Download className="size-5" />
              </div>
              <div>
                <CardTitle className="text-lg font-headline font-bold">How to Download Code</CardTitle>
                <CardDescription>Follow these steps to get your project ZIP file</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              <div className="flex gap-4 items-start">
                <div className="size-6 rounded-full bg-indigo text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</div>
                <p className="text-sm text-indigo-dark/80">Look at the **top right corner** of the Firebase Studio interface (outside of this preview window).</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="size-6 rounded-full bg-indigo text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</div>
                <p className="text-sm text-indigo-dark/80">Click the button labeled **"Download"** or the icon showing an **arrow pointing down**.</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="size-6 rounded-full bg-indigo text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</div>
                <p className="text-sm text-indigo-dark/80">A ZIP file containing all your project files, including components, AI flows, and configuration, will be generated and downloaded to your computer.</p>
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
