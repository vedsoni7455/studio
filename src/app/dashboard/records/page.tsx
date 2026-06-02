
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Search, 
  Upload, 
  Filter, 
  Download, 
  Eye, 
  Calendar,
  Share2,
  CheckCircle2,
  Clock,
  MoreVertical,
  MessageSquare
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const records = [
  {
    id: "REC-001",
    title: "Annual Cardiovascular Screening",
    patientName: "Rajesh Kumar",
    type: "Diagnostic Report",
    date: "2025-05-12",
    status: "Verified",
    size: "2.4 MB"
  },
  {
    id: "REC-002",
    title: "Post-Op Chest X-Ray",
    patientName: "Anita Sharma",
    type: "Imaging Scan",
    date: "2025-05-14",
    status: "Verified",
    size: "18.1 MB"
  },
  {
    id: "REC-003",
    title: "Blood Biochemistry Profile",
    patientName: "Vikram Singh",
    type: "Lab Report",
    date: "2025-05-10",
    status: "Awaiting Verification",
    size: "1.2 MB"
  },
  {
    id: "REC-004",
    title: "Discharge Summary - Cardiology",
    patientName: "Rajesh Kumar",
    type: "Clinical Note",
    date: "2025-04-28",
    status: "Verified",
    size: "850 KB"
  },
  {
    id: "REC-005",
    title: "Emergency ECG Analysis",
    patientName: "Anita Sharma",
    type: "Diagnostic Report",
    date: "2025-05-14",
    status: "Verified",
    size: "4.2 MB"
  }
];

export default function RecordsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const handleDownload = (recordTitle: string) => {
    toast({
      title: "Download Started",
      description: `Preparing ${recordTitle} for download...`,
    });
  };

  const filteredRecords = records.filter(record => 
    record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-indigo-dark">Clinical Records</h2>
          <p className="text-muted-foreground mt-1">Centralized document management for patient history and lab data.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-indigo/20 text-indigo font-bold h-11">
             <Filter className="size-4 mr-2" />
             Filters
          </Button>
          <Button className="rounded-xl bg-indigo hover:bg-indigo-dark shadow-lg shadow-indigo/20 font-bold h-11">
             <Upload className="size-4 mr-2" />
             Upload Document
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Categories Sidebar */}
        <div className="space-y-6">
           <Card className="border-none shadow-xl shadow-indigo/5 bg-white">
             <CardHeader className="pb-4">
               <CardTitle className="text-base font-headline font-bold">Document Library</CardTitle>
             </CardHeader>
             <CardContent className="space-y-1 px-2">
                {[
                  { label: "All Records", count: 142, icon: FileText, active: true },
                  { label: "Lab Reports", count: 48, icon: CheckCircle2, active: false },
                  { label: "Imaging Scans", count: 24, icon: Eye, active: false },
                  { label: "Clinical Notes", count: 35, icon: MessageSquare, active: false },
                  { label: "Prescriptions", count: 22, icon: FileText, active: false },
                  { label: "Pending Verification", count: 12, icon: Clock, active: false },
                ].map((item, i) => (
                  <Button 
                    key={i} 
                    variant={item.active ? "secondary" : "ghost"} 
                    className={cn(
                      "w-full justify-between rounded-xl h-12 px-4 font-bold text-sm",
                      item.active ? "bg-indigo text-white hover:bg-indigo/90" : "text-indigo-dark/70 hover:bg-indigo/5"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="size-4" />
                      {item.label}
                    </div>
                    <Badge variant={item.active ? "outline" : "secondary"} className={cn("text-[10px] font-bold", item.active ? "text-white border-white/30" : "")}>
                      {item.count}
                    </Badge>
                  </Button>
                ))}
             </CardContent>
           </Card>

           <Card className="border-none shadow-xl shadow-indigo/5 bg-indigo p-6 text-white text-center">
              <Share2 className="size-10 mx-auto mb-4 opacity-50" />
              <h4 className="font-headline font-bold mb-2">Patient Data Sharing</h4>
              <p className="text-xs text-white/70 leading-relaxed mb-4">
                Securely share clinical data with external specialists via ABDM gateway.
              </p>
              <Button size="sm" className="w-full bg-white text-indigo font-bold hover:bg-sky rounded-lg">
                Manage Consent
              </Button>
           </Card>
        </div>

        {/* Records Grid */}
        <div className="lg:col-span-3 space-y-6">
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
              <Input 
                placeholder="Search records by title, patient name, or type..." 
                className="pl-12 h-14 rounded-2xl bg-white border-none shadow-xl shadow-indigo/5 text-lg font-medium focus-visible:ring-indigo/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRecords.map((record) => (
                <Card key={record.id} className="border-none shadow-md shadow-indigo/5 bg-white group hover:shadow-xl transition-all border-l-4 border-l-transparent hover:border-l-indigo">
                  <CardContent className="p-5 flex gap-4">
                    <div className="size-14 rounded-2xl bg-indigo/5 flex items-center justify-center shrink-0 text-indigo group-hover:bg-indigo group-hover:text-white transition-colors">
                      <FileText className="size-6" />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-[9px] font-bold uppercase tracking-tight h-4 px-1.5">{record.type}</Badge>
                        <Button variant="ghost" size="icon" className="size-6 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreVertical className="size-4" />
                        </Button>
                      </div>
                      <h4 className="font-headline font-bold text-indigo-dark truncate pr-4">{record.title}</h4>
                      <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-medium">
                         <span className="flex items-center gap-1">
                           <Calendar className="size-3" />
                           {record.date}
                         </span>
                         <span>•</span>
                         <span>{record.size}</span>
                      </div>
                      <div className="pt-2 flex items-center justify-between">
                         <div className="flex items-center gap-1.5">
                            <div className="size-5 rounded-full bg-secondary flex items-center justify-center text-[8px] font-bold">
                              {record.patientName.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="text-xs font-bold text-indigo-dark/70">{record.patientName}</span>
                         </div>
                         <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                              variant="outline" 
                              size="icon" 
                              className="size-8 rounded-lg border-indigo/10 text-indigo"
                              onClick={() => handleDownload(record.title)}
                            >
                              <Download className="size-4" />
                            </Button>
                            <Button variant="outline" size="icon" className="size-8 rounded-lg border-indigo/10 text-indigo">
                              <Eye className="size-4" />
                            </Button>
                         </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
           </div>

           {filteredRecords.length === 0 && (
             <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
               <div className="size-16 rounded-full bg-indigo/5 flex items-center justify-center">
                 <FileText className="size-8 text-indigo/20" />
               </div>
               <div>
                 <h3 className="text-lg font-headline font-bold text-indigo-dark">No records found</h3>
                 <p className="text-sm text-muted-foreground max-w-xs">No clinical documents match your current search terms.</p>
               </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
