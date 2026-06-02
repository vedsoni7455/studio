
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Dna, 
  Activity, 
  BrainCircuit, 
  Zap, 
  TrendingUp, 
  AlertTriangle,
  Play,
  RotateCcw,
  ShieldCheck
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const hrvData = [
  { time: '00:00', value: 65 },
  { time: '04:00', value: 72 },
  { time: '08:00', value: 48 },
  { time: '12:00', value: 55 },
  { time: '16:00', value: 42 },
  { time: '20:00', value: 60 },
  { time: '23:59', value: 68 },
];

const riskData = [
  { day: 'Day 1', risk: 10 },
  { day: 'Day 2', risk: 15 },
  { day: 'Day 3', risk: 25 },
  { day: 'Day 4', risk: 45 },
  { day: 'Day 5', risk: 78 },
  { day: 'Day 6', risk: 82 },
  { day: 'Day 7', risk: 85 },
];

export default function HealthTwinPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <Badge variant="secondary" className="bg-cerulean/10 text-cerulean border-cerulean/20 font-bold uppercase tracking-widest text-[10px]">Active Simulation</Badge>
             <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">• Model ID: HT-ASHARMA-02</span>
          </div>
          <h2 className="text-3xl font-headline font-bold text-indigo-dark">Digital Health Twin: Anita Sharma</h2>
          <p className="text-muted-foreground mt-1">Predictive physiological simulation and preventative risk analysis.</p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline" className="rounded-xl border-indigo/20 text-indigo font-bold">
             <RotateCcw className="size-4 mr-2" />
             Reset Model
           </Button>
           <Button className="rounded-xl bg-indigo hover:bg-indigo-dark shadow-lg shadow-indigo/20 font-bold">
             <Play className="size-4 mr-2" />
             Run Forecast
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Status */}
        <div className="space-y-6">
          <Card className="border-none shadow-xl shadow-indigo/5 bg-indigo text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Dna className="size-24" />
            </div>
            <CardHeader className="relative z-10">
              <CardTitle className="text-lg font-headline font-bold">Model Fidelity</CardTitle>
              <CardDescription className="text-white/70">Sync strength with real-time sensors</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 space-y-6">
               <div className="flex items-center gap-4">
                 <div className="size-16 rounded-3xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                    <span className="text-2xl font-bold">94%</span>
                 </div>
                 <div className="space-y-1">
                   <p className="text-xs font-bold text-white/70 uppercase">High Accuracy</p>
                   <p className="text-[10px] leading-relaxed">Model calibrated with 48h wearable telemetry.</p>
                 </div>
               </div>
               
               <div className="space-y-3 border-t border-white/10 pt-4">
                 <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Active Sim Params</p>
                 {[
                   { label: "Blood Pressure", val: "142/95", status: "Elevated" },
                   { label: "Heart Rate (Resting)", val: "82 bpm", status: "Stable" },
                   { label: "Cortisol Est.", val: "18.4 µg/dL", status: "High" },
                 ].map((p, i) => (
                   <div key={i} className="flex justify-between items-center text-xs">
                     <span className="text-white/60">{p.label}</span>
                     <div className="text-right">
                       <p className="font-bold">{p.val}</p>
                       <p className="text-[9px] font-bold uppercase text-amber-400">{p.status}</p>
                     </div>
                   </div>
                 ))}
               </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl shadow-indigo/5 bg-white">
            <CardHeader>
              <CardTitle className="text-sm font-headline font-bold">Simulation Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="space-y-2">
                 <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Temporal Scale</label>
                 <div className="grid grid-cols-2 gap-2">
                   <Button variant="secondary" size="sm" className="rounded-lg text-[10px] font-bold h-8">24 Hours</Button>
                   <Button variant="ghost" size="sm" className="rounded-lg text-[10px] font-bold h-8">7 Days</Button>
                 </div>
               </div>
               <div className="space-y-2">
                 <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Scenario Overlays</label>
                 <div className="flex flex-wrap gap-2">
                   <Badge variant="outline" className="rounded-md border-indigo/20 text-indigo cursor-pointer hover:bg-indigo/5">Medication Non-Adherence</Badge>
                   <Badge variant="outline" className="rounded-md border-indigo/20 text-indigo cursor-pointer hover:bg-indigo/5">High Stress Environment</Badge>
                 </div>
               </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Charts Area */}
        <div className="lg:col-span-3 space-y-6">
          <Tabs defaultValue="forecasting">
            <TabsList className="bg-secondary/50 p-1 rounded-2xl h-12 mb-6">
              <TabsTrigger value="forecasting" className="rounded-xl px-6 font-bold data-[state=active]:bg-white data-[state=active]:text-indigo shadow-none">
                <TrendingUp className="size-4 mr-2" />
                Forecast Analysis
              </TabsTrigger>
              <TabsTrigger value="telemetry" className="rounded-xl px-6 font-bold data-[state=active]:bg-white data-[state=active]:text-indigo shadow-none">
                <Activity className="size-4 mr-2" />
                Live Telemetry
              </TabsTrigger>
            </TabsList>

            <TabsContent value="forecasting" className="space-y-6 mt-0">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <Card className="border-none shadow-xl shadow-indigo/5 bg-white overflow-hidden">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                         <CardTitle className="text-base font-headline font-bold">Event Probability Curve</CardTitle>
                         <AlertTriangle className="size-5 text-destructive animate-pulse" />
                      </div>
                      <CardDescription>Cardiac risk prediction over 7 days</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[250px] p-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={riskData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} dy={10} />
                          <YAxis hide />
                          <Tooltip 
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            labelStyle={{ fontWeight: 800, color: '#4E4AD8' }}
                          />
                          <Area type="monotone" dataKey="risk" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorRisk)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardContent>
                 </Card>

                 <Card className="border-none shadow-xl shadow-indigo/5 bg-white overflow-hidden">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                         <CardTitle className="text-base font-headline font-bold">Anomaly Detection (HRV)</CardTitle>
                         <BrainCircuit className="size-5 text-cerulean" />
                      </div>
                      <CardDescription>Heart Rate Variability trends vs Baseline</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[250px] p-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={hrvData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                          <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} dy={10} />
                          <YAxis hide />
                          <Tooltip 
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            labelStyle={{ fontWeight: 800, color: '#4E4AD8' }}
                          />
                          <Line type="monotone" dataKey="value" stroke="#2581EB" strokeWidth={3} dot={{ r: 4, fill: '#2581EB', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                 </Card>
               </div>

               {/* AI Recommendations */}
               <Card className="border-none shadow-xl shadow-indigo/5 bg-emerald-50 border-l-4 border-l-emerald-500">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="size-5 text-emerald-600" />
                      <CardTitle className="text-base font-headline font-bold text-emerald-800">Preventative Intervention Plan</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-emerald-900/80 leading-relaxed">
                      AI analysis suggests that adjusting medication timing by 2 hours and increasing fluid intake could reduce the 7-day risk spike from 85% to 32%.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Button className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-10 px-6">Apply Recommended Plan</Button>
                      <Button variant="outline" className="rounded-xl border-emerald-200 text-emerald-700 hover:bg-emerald-100 font-bold h-10">Generate Detailed Report</Button>
                    </div>
                  </CardContent>
               </Card>
            </TabsContent>
            
            <TabsContent value="telemetry" className="mt-0">
               <Card className="border-none shadow-xl shadow-indigo/5 bg-white p-20 flex flex-col items-center justify-center text-center">
                  <Activity className="size-16 text-indigo/20 mb-6 animate-pulse" />
                  <h3 className="text-xl font-headline font-bold text-indigo-dark mb-2">Live Telemetry Feed</h3>
                  <p className="text-muted-foreground max-w-sm">Synchronizing with wearable sensors and clinical monitors. Real-time stream will appear here.</p>
               </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
