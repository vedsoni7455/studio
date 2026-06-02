import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Activity, 
  Users, 
  TrendingUp, 
  Calendar, 
  ArrowUpRight, 
  Clock,
  AlertTriangle
} from "lucide-react";
import { appointments, patients } from "@/lib/db-mock";

export default function DashboardOverview() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold tracking-tight text-indigo-dark">Good Morning, Dr. Mehta</h2>
          <p className="text-muted-foreground mt-1">You have 8 appointments scheduled for today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-indigo/20 text-indigo hover:bg-indigo/5">
            <Calendar className="mr-2 size-4" />
            Schedule
          </Button>
          <Button className="rounded-xl bg-indigo hover:bg-indigo-dark shadow-lg shadow-indigo/20">
            Generate Report
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Patients", value: "1,284", icon: Users, trend: "+12%", color: "text-indigo" },
          { label: "AI Diagnostics", value: "142", icon: Activity, trend: "+5%", color: "text-cerulean" },
          { label: "Avg. Wait Time", value: "14m", icon: Clock, trend: "-2m", color: "text-emerald-600" },
          { label: "Health Alerts", value: "12", icon: AlertTriangle, trend: "4 High", color: "text-destructive" },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-md shadow-indigo/5 overflow-hidden group">
            <CardContent className="p-6 relative">
              <div className={cn("size-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110", stat.color.replace('text', 'bg').concat('/10'))}>
                <stat.icon className={cn("size-6", stat.color)} />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-headline font-bold">{stat.value}</h3>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">{stat.trend}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Schedule */}
        <Card className="lg:col-span-2 border-none shadow-md shadow-indigo/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="font-headline font-bold text-xl">Today's Schedule</CardTitle>
              <CardDescription>Review upcoming patient consultations</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary font-bold">View Calendar</Button>
          </CardHeader>
          <CardContent className="px-0">
            <div className="divide-y border-t">
              {appointments.map((apt) => (
                <div key={apt.id} className="flex items-center justify-between p-4 hover:bg-secondary/20 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-full bg-indigo/10 flex items-center justify-center font-bold text-indigo">
                      {apt.patientName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-bold group-hover:text-primary transition-colors">{apt.patientName}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Clock className="size-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{apt.time}</span>
                        <span className="text-xs text-muted-foreground px-2">•</span>
                        <Badge variant="secondary" className="text-[10px] px-2 py-0 h-4 uppercase font-bold tracking-tight">
                          {apt.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" className="rounded-lg hover:bg-primary hover:text-white">
                    Start Session
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Health Insights */}
        <Card className="border-none shadow-md shadow-indigo/5 bg-indigo text-white">
          <CardHeader>
            <CardTitle className="font-headline font-bold">Health Twin Insights</CardTitle>
            <CardDescription className="text-white/70">Critical simulation alerts for your cohort</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="size-4 text-amber-400" />
                <p className="text-sm font-bold">Pre-Symptom Risk Detection</p>
              </div>
              <p className="text-xs text-white/80 leading-relaxed">
                Anita Sharma's digital twin predicts 78% risk of cardiac event in next 12 hours based on anomaly in HRV data.
              </p>
              <Button size="sm" className="w-full mt-4 bg-white text-indigo hover:bg-sky font-bold rounded-lg">
                Initiate Protocol
              </Button>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold text-white/60 uppercase tracking-widest">Cohort Trends</p>
              {[
                { label: "Diabetes Type-II Risk", val: 65 },
                { label: "Hypertension (Stage 1)", val: 42 },
                { label: "Vitamin D Deficiency", val: 88 },
              ].map((item, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span>{item.label}</span>
                    <span>{item.val}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-cerulean rounded-full" style={{ width: `${item.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
