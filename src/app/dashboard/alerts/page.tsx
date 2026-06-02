
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  Bell, 
  CheckCircle2, 
  Clock, 
  User, 
  MessageSquare, 
  Video, 
  ChevronRight,
  Filter
} from "lucide-react";
import { cn } from "@/lib/utils";

const alerts = [
  {
    id: 1,
    patientName: "Anita Sharma",
    abhabId: "anita.sharma@abdm",
    type: "Cardiac Event Risk",
    severity: "Critical",
    description: "78% probability of cardiac event predicted by digital twin simulation within 12 hours. HRV anomaly detected.",
    time: "10 mins ago",
    status: "New"
  },
  {
    id: 2,
    patientName: "Rajesh Kumar",
    abhabId: "rajesh.kumar@abdm",
    type: "Medication Adherence",
    severity: "Moderate",
    description: "Smart pillbox hasn't detected morning dose of Ramipril 5mg. Patient has high adherence score history.",
    time: "2 hours ago",
    status: "In Progress"
  },
  {
    id: 3,
    patientName: "Vikram Singh",
    abhabId: "vikram.singh@abdm",
    type: "Lab Result Anomaly",
    severity: "High",
    description: "Creatinine levels increased to 2.1 mg/dL in latest automated lab upload. Previous baseline 1.2 mg/dL.",
    time: "4 hours ago",
    status: "New"
  },
  {
    id: 4,
    patientName: "Sunita Reddy",
    abhabId: "sunita.reddy@abdm",
    type: "Oxygen Saturation",
    severity: "Critical",
    description: "SpO2 dropped to 91% for 3 consecutive readings. Patient is post-operative Day 2.",
    time: "6 hours ago",
    status: "Resolved"
  }
];

export default function AlertsPage() {
  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'Critical': return "bg-destructive/10 text-destructive border-destructive/20";
      case 'High': return "bg-amber-600/10 text-amber-600 border-amber-600/20";
      case 'Moderate': return "bg-indigo/10 text-indigo border-indigo/20";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-indigo-dark">Intelligence Alerts</h2>
          <p className="text-muted-foreground mt-1">AI-detected clinical anomalies and urgent patient needs.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="rounded-xl border-indigo/10 text-indigo font-bold">
            <Filter className="size-4 mr-2" />
            Filter
          </Button>
          <Button variant="ghost" className="rounded-xl text-muted-foreground font-bold">
            Mark all as read
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {alerts.map((alert) => (
          <Card key={alert.id} className={cn(
            "border-none shadow-md shadow-indigo/5 transition-all hover:shadow-lg relative overflow-hidden",
            alert.status === 'Resolved' ? "opacity-60 grayscale-[0.5]" : ""
          )}>
            {/* Severity Strip */}
            <div className={cn(
              "absolute left-0 top-0 bottom-0 w-1.5",
              alert.severity === 'Critical' ? "bg-destructive" : alert.severity === 'High' ? "bg-amber-500" : "bg-indigo"
            )} />
            
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="outline" className={cn("text-[10px] font-bold uppercase tracking-widest h-5", getSeverityStyles(alert.severity))}>
                      {alert.severity}
                    </severity>
                    <span className="text-xs font-bold text-indigo-dark">{alert.type}</span>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Clock className="size-3" />
                      {alert.time}
                    </span>
                    {alert.status === 'New' && (
                       <div className="size-2 rounded-full bg-destructive animate-pulse" />
                    )}
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-headline font-bold text-indigo-dark">{alert.patientName}</h3>
                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">{alert.abhabId}</p>
                  </div>
                  
                  <p className="text-sm text-indigo-dark/70 leading-relaxed bg-indigo/5 p-4 rounded-xl border border-indigo/10 italic">
                    "{alert.description}"
                  </p>
                </div>

                <div className="flex flex-row md:flex-col gap-2 justify-end md:w-48">
                  {alert.status !== 'Resolved' ? (
                    <>
                      <Button className="w-full rounded-xl bg-indigo hover:bg-indigo-dark shadow-md font-bold">
                        <Video className="size-4 mr-2" />
                        Teleconsult
                      </Button>
                      <Button variant="outline" className="w-full rounded-xl border-indigo/20 text-indigo font-bold">
                        <MessageSquare className="size-4 mr-2" />
                        Message
                      </Button>
                    </>
                  ) : (
                    <div className="flex items-center justify-center gap-2 h-full text-emerald-600 font-bold bg-emerald-50 rounded-xl border border-emerald-100 p-4">
                      <CheckCircle2 className="size-5" />
                      <span className="text-sm">Resolved</span>
                    </div>
                  )}
                  <Button variant="ghost" size="sm" className="w-full text-[10px] font-bold uppercase tracking-widest mt-auto">
                    View Case File
                    <ChevronRight className="size-3 ml-1" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="pt-8 border-t flex flex-col items-center gap-4">
        <div className="size-12 rounded-full bg-secondary/50 flex items-center justify-center">
          <Bell className="size-6 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground font-medium">End of active alerts</p>
      </div>
    </div>
  );
}
