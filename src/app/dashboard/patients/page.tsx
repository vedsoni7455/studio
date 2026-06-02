
"use client";

import { useState } from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Search, 
  UserPlus, 
  Filter, 
  MoreVertical, 
  FileText, 
  Video, 
  AlertCircle 
} from "lucide-react";
import { patients, Patient } from "@/lib/db-mock";
import { cn } from "@/lib/utils";

export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.abhabId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: Patient['status']) => {
    switch (status) {
      case 'Critical': return "bg-destructive/10 text-destructive border-destructive/20";
      case 'Stable': return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
      case 'Recovering': return "bg-cerulean/10 text-cerulean border-cerulean/20";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const getRiskColor = (score: number) => {
    if (score > 70) return "text-destructive";
    if (score > 30) return "text-amber-500";
    return "text-emerald-500";
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-indigo-dark">Patient Registry</h2>
          <p className="text-muted-foreground mt-1">Manage electronic health records and monitor patient status.</p>
        </div>
        <Button className="rounded-xl bg-indigo hover:bg-indigo-dark shadow-lg shadow-indigo/20">
          <UserPlus className="mr-2 size-4" />
          Add New Patient
        </Button>
      </div>

      <Card className="border-none shadow-xl shadow-indigo/5 bg-white">
        <CardHeader className="pb-0 pt-6 px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name or ABHA ID..." 
                className="pl-10 rounded-xl bg-secondary/30 border-none focus-visible:ring-indigo/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="rounded-lg border-indigo/10 text-indigo">
                <Filter className="mr-2 size-3" />
                Filter
              </Button>
              <Button variant="outline" size="sm" className="rounded-lg border-indigo/10 text-indigo">
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0 mt-6">
          <Table>
            <TableHeader className="bg-indigo/5">
              <TableRow className="hover:bg-transparent border-indigo/10">
                <TableHead className="w-[250px] font-bold text-indigo/70 py-4 px-6">Patient Name</TableHead>
                <TableHead className="font-bold text-indigo/70 py-4">ABHA ID</TableHead>
                <TableHead className="font-bold text-indigo/70 py-4">Status</TableHead>
                <TableHead className="font-bold text-indigo/70 py-4">Risk Score</TableHead>
                <TableHead className="font-bold text-indigo/70 py-4">Last Visit</TableHead>
                <TableHead className="text-right font-bold text-indigo/70 py-4 px-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map((patient) => (
                <TableRow key={patient.id} className="hover:bg-indigo/[0.02] border-indigo/5">
                  <TableCell className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-full bg-indigo/10 flex items-center justify-center font-bold text-indigo text-xs">
                        {patient.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-indigo-dark text-sm">{patient.name}</p>
                        <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tight">{patient.age}Y • {patient.gender} • {patient.bloodType}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <code className="text-[10px] font-mono bg-secondary/50 px-2 py-1 rounded text-indigo-dark">
                      {patient.abhabId}
                    </code>
                  </TableCell>
                  <TableCell className="py-4">
                    <Badge variant="outline" className={cn("text-[10px] font-bold uppercase tracking-tight h-5 px-2", getStatusColor(patient.status))}>
                      {patient.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-12 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full rounded-full", patient.riskScore > 70 ? "bg-destructive" : patient.riskScore > 30 ? "bg-amber-500" : "bg-emerald-500")}
                          style={{ width: `${patient.riskScore}%` }}
                        />
                      </div>
                      <span className={cn("text-xs font-bold", getRiskColor(patient.riskScore))}>{patient.riskScore}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4 text-xs font-medium text-muted-foreground">
                    {patient.lastVisit}
                  </TableCell>
                  <TableCell className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="size-8 rounded-lg text-indigo hover:bg-indigo/10" title="View Records">
                        <FileText className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="size-8 rounded-lg text-indigo hover:bg-indigo/10" title="Start Consultation">
                        <Video className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="size-8 rounded-lg text-muted-foreground">
                        <MoreVertical className="size-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {filteredPatients.length === 0 && (
            <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
              <div className="size-16 rounded-full bg-indigo/5 flex items-center justify-center">
                <Search className="size-8 text-indigo/20" />
              </div>
              <div>
                <h3 className="text-lg font-headline font-bold text-indigo-dark">No patients found</h3>
                <p className="text-sm text-muted-foreground max-w-xs">We couldn't find any patient matching your search criteria.</p>
              </div>
              <Button variant="outline" className="rounded-xl border-indigo/20 text-indigo" onClick={() => setSearchTerm("")}>
                Clear Search
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
