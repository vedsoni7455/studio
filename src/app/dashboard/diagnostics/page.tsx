"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Stethoscope, 
  Upload, 
  Search, 
  FileText, 
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  BrainCircuit,
  Microscope
} from "lucide-react";
import { doctorAidDiagnosticEngine, DoctorAidDiagnosticEngineOutput } from "@/ai/flows/doctor-aid-diagnostic-engine";

export default function DiagnosticsPage() {
  const [symptoms, setSymptoms] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DoctorAidDiagnosticEngineOutput | null>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const diagnosis = await doctorAidDiagnosticEngine({
        symptomsText: symptoms
      });
      setResult(diagnosis);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-indigo-dark">AI Diagnostic Engine</h2>
          <p className="text-muted-foreground mt-1">Multi-modal clinical intelligence for differential diagnosis.</p>
        </div>
        <div className="hidden md:flex items-center gap-2 text-sm text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
          <BrainCircuit className="size-4" />
          MedGemma v3.2 Active
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="border-none shadow-xl shadow-indigo/5 bg-white">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-headline font-bold">Patient Data Input</CardTitle>
              <CardDescription>Provide symptoms or upload clinical reports</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Clinical Presentation</label>
                <Textarea 
                  placeholder="Describe patient's symptoms, duration, and severity in detail..." 
                  className="min-h-[160px] rounded-2xl bg-secondary/20 border-indigo/10 focus:ring-primary/20 p-4"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl border-2 border-dashed border-indigo/20 flex flex-col items-center justify-center gap-3 bg-indigo/5 hover:bg-indigo/10 transition-colors cursor-pointer group">
                  <div className="size-10 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <ImageIcon className="size-5 text-indigo" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold">Imaging Scans</p>
                    <p className="text-[10px] text-muted-foreground mt-1">X-ray, CT, MRI, Ultrasound</p>
                  </div>
                </div>
                <div className="p-6 rounded-2xl border-2 border-dashed border-indigo/20 flex flex-col items-center justify-center gap-3 bg-indigo/5 hover:bg-indigo/10 transition-colors cursor-pointer group">
                  <div className="size-10 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Microscope className="size-5 text-indigo" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold">Lab Reports</p>
                    <p className="text-[10px] text-muted-foreground mt-1">PDF, JPG, DICOM files</p>
                  </div>
                </div>
              </div>

              <Button 
                className="w-full h-14 rounded-2xl bg-indigo hover:bg-indigo-dark text-lg font-bold shadow-lg shadow-indigo/20 disabled:opacity-50"
                onClick={handleAnalyze}
                disabled={isAnalyzing || !symptoms}
              >
                {isAnalyzing ? (
                  <>
                    <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3" />
                    Analyzing Clinical Data...
                  </>
                ) : (
                  <>
                    <BrainCircuit className="mr-3 size-5" />
                    Process Multimodal Diagnosis
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <Card className="border-none shadow-xl shadow-indigo/5 bg-white h-full animate-in fade-in zoom-in-95 duration-500">
              <CardHeader className="pb-2 border-b bg-indigo/5 rounded-t-xl">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-headline font-bold text-indigo">AI Diagnostics Result</CardTitle>
                  <Badge variant="default" className="bg-emerald-500 text-white font-bold">
                    {result.confidenceScore}% Confidence
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Primary Diagnosis</label>
                  <p className="text-xl font-headline font-bold text-indigo-dark">{result.diagnosis}</p>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Clinical Reasoning</label>
                  <p className="text-sm text-muted-foreground leading-relaxed">{result.explanation}</p>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Recommended Tests</label>
                  <div className="grid gap-2">
                    {result.recommendedTests.map((test, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30 border border-indigo/5 text-sm font-medium">
                        <CheckCircle2 className="size-4 text-primary shrink-0" />
                        {test}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t flex gap-3">
                  <Button variant="outline" className="flex-1 rounded-xl border-indigo/20 text-indigo font-bold">Save to EHR</Button>
                  <Button className="flex-1 rounded-xl bg-indigo hover:bg-indigo-dark shadow-md font-bold">Share Report</Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-none shadow-xl shadow-indigo/5 bg-indigo/5 h-full flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-indigo/10">
              <div className="size-20 rounded-3xl bg-white flex items-center justify-center shadow-lg mb-6">
                <BrainCircuit className="size-10 text-indigo animate-pulse" />
              </div>
              <h3 className="text-lg font-headline font-bold text-indigo-dark mb-2">Engine Awaiting Input</h3>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                Enter symptoms or upload clinical reports to generate an AI-assisted differential diagnosis.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
