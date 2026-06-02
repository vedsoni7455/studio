"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Video, 
  Mic, 
  MicOff, 
  VideoOff, 
  MessageSquare, 
  Globe, 
  FileText, 
  Sparkles,
  User,
  PhoneOff,
  ChevronRight
} from "lucide-react";
import { teleconsultationTranslator } from "@/ai/flows/teleconsultation-translator";
import { cn } from "@/lib/utils";

export default function ConsultationsPage() {
  const [messages, setMessages] = useState<{ text: string, sender: 'doctor' | 'patient', translated?: string }[]>([
    { text: "Hello Rajesh, how are you feeling today?", sender: 'doctor' },
    { text: "नमस्ते डॉक्टर, मुझे सीने में थोड़ा दर्द महसूस हो रहा है।", sender: 'patient', translated: "Namaste Doctor, I'm feeling some pain in my chest." },
  ]);
  const [isTranslating, setIsTranslating] = useState(false);

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-10rem)] animate-in fade-in duration-500">
      
      {/* Video Call Column */}
      <div className="lg:col-span-2 space-y-6 flex flex-col">
        <div className="relative flex-1 rounded-3xl overflow-hidden bg-slate-900 shadow-2xl">
          {/* Main Feed (Patient) */}
          <img 
            src="https://picsum.photos/seed/patient1/1280/720" 
            alt="Patient Feed"
            className="w-full h-full object-cover opacity-80"
          />
          
          {/* PiP (Doctor) */}
          <div className="absolute top-6 right-6 w-48 aspect-video rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl">
             <img 
              src="https://picsum.photos/seed/doctor1/320/180" 
              alt="Doctor Feed"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Biomarker Overlay */}
          <div className="absolute top-6 left-6 p-4 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 text-white space-y-3">
             <div className="flex items-center gap-2">
               <div className="size-2 rounded-full bg-emerald-500 animate-pulse" />
               <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">Biomarker Analysis</span>
             </div>
             <div className="space-y-2">
               <div className="flex justify-between text-xs font-bold">
                 <span>Stress Level</span>
                 <span className="text-amber-400">Moderate (64)</span>
               </div>
               <div className="flex justify-between text-xs font-bold">
                 <span>Pain Indicators</span>
                 <span className="text-emerald-400">None Detected</span>
               </div>
             </div>
          </div>

          {/* Controls */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
             <Button variant="outline" size="icon" className="size-14 rounded-full bg-white/10 border-white/20 text-white backdrop-blur-md hover:bg-white/20">
               <Mic className="size-6" />
             </Button>
             <Button variant="outline" size="icon" className="size-14 rounded-full bg-white/10 border-white/20 text-white backdrop-blur-md hover:bg-white/20">
               <Video className="size-6" />
             </Button>
             <Button variant="destructive" size="icon" className="size-14 rounded-full shadow-lg shadow-destructive/40">
               <PhoneOff className="size-6" />
             </Button>
          </div>
        </div>

        {/* Translation Bar */}
        <Card className="border-none shadow-xl shadow-indigo/5 bg-indigo p-1">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-3">
              <Globe className="size-5 text-white/70" />
              <p className="text-sm font-bold text-white">Real-time Translation Active</p>
              <Badge variant="outline" className="border-white/30 text-white bg-white/10 ml-2">Hindi ↔ English</Badge>
            </div>
            <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest">Powered by Bhashini AI</p>
          </div>
        </Card>
      </div>

      {/* Side Column: Chat + Auto-Notes */}
      <div className="space-y-6 flex flex-col">
        <Tabs defaultValue="chat" className="flex-1 flex flex-col h-full">
          <TabsList className="grid grid-cols-2 rounded-2xl bg-indigo/5 p-1 mb-4 h-12">
            <TabsTrigger value="chat" className="rounded-xl font-bold data-[state=active]:bg-white data-[state=active]:text-indigo data-[state=active]:shadow-sm">
              <MessageSquare className="size-4 mr-2" />
              Transcribe
            </TabsTrigger>
            <TabsTrigger value="notes" className="rounded-xl font-bold data-[state=active]:bg-white data-[state=active]:text-indigo data-[state=active]:shadow-sm">
              <FileText className="size-4 mr-2" />
              AI Notes
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="chat" className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar mt-0">
            {messages.map((m, i) => (
              <div key={i} className={cn("flex flex-col gap-2", m.sender === 'doctor' ? "items-end" : "items-start")}>
                <div className={cn(
                  "max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed",
                  m.sender === 'doctor' 
                    ? "bg-indigo text-white rounded-tr-none shadow-md" 
                    : "bg-white text-indigo-dark rounded-tl-none shadow-sm border"
                )}>
                  {m.text}
                </div>
                {m.translated && (
                  <div className="flex items-center gap-2 px-2">
                    <Sparkles className="size-3 text-cerulean" />
                    <span className="text-[11px] font-medium text-muted-foreground italic">{m.translated}</span>
                  </div>
                )}
              </div>
            ))}
          </TabsContent>

          <TabsContent value="notes" className="flex-1 space-y-4 mt-0">
            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-100 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <Sparkles className="size-4 text-amber-500" />
                   <p className="text-xs font-bold text-amber-700 uppercase">Live AI Documentation</p>
                </div>
                <div className="size-2 rounded-full bg-amber-500 animate-pulse" />
              </div>
              
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-amber-600 uppercase">Subjective</p>
                  <p className="text-xs text-amber-900 leading-relaxed">Patient reports sharp chest pain localized in center-left, lasting 10-15 mins. No previous history.</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-amber-600 uppercase">Assessment</p>
                  <p className="text-xs text-amber-900 leading-relaxed">Suspected Angina pectoris vs muscular strain. Confidence 65%.</p>
                </div>
              </div>
              
              <Button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl border-none">
                Generate SOAP Note
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Prescription Preview */}
        <Card className="border-none shadow-lg shadow-indigo/5 bg-white border-l-4 border-l-cerulean">
          <CardHeader className="p-4 pb-0">
            <CardTitle className="text-sm font-headline font-bold">Draft Prescription</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
             <div className="space-y-2">
               <div className="flex items-center justify-between text-xs">
                 <span className="font-bold">Tab. Sorbitrate 5mg</span>
                 <span className="text-muted-foreground">SOS</span>
               </div>
               <div className="flex items-center justify-between text-xs">
                 <span className="font-bold">Tab. Aspirin 75mg</span>
                 <span className="text-muted-foreground">OD x 10 Days</span>
               </div>
             </div>
             <Button variant="outline" className="w-full mt-4 h-9 rounded-lg border-cerulean text-cerulean font-bold text-xs">
               E-Sign & Send
             </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}