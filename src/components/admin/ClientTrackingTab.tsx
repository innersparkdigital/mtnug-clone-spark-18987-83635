import { csvSafeCell } from "@/lib/csv";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { withTimeout } from "@/lib/rpcTimeout";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, Legend } from "recharts";

interface Summary {
  unique_clients: number; one_session: number; repeat_clients: number;
  new_last_30d: number; returning_last_30d: number; lapsed_60d: number;
}
interface MonthRow { month: string; new_clients: number; returning_clients: number; sessions: number; }
interface ClientRow {
  full_name: string; country: string; first_session: string; last_session: string;
  sessions: number; therapists: number; status: "new" | "returning"; days_since_last: number;
}

type Filter = "all" | "new" | "returning" | "lapsed";

const monthLabel = (m: string) => {
  const [y, mo] = m.split("-");
  return new Date(Number(y), Number(mo) - 1, 1).toLocaleDateString(undefined, { month: "short", year: "2-digit" });
};

const Stat = ({ label, value, hint }: { label: string; value: number | string; hint?: string }) => (
  <Card>
    <CardContent className="pt-5 pb-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
      {hint && <p className="text-[11px] text-muted-foreground mt-1">{hint}</p>}
    </CardContent>
  </Card>
);

const ClientTrackingTab = () => {
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [monthly, setMonthly] = useState<MonthRow[]>([]);
  const [clients, setClients] = useState<ClientRow[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");

  const load = async () => {
    setLoading(true);
    setErr(null);
    const { data, error } = await withTimeout<any>(supabase.rpc("admin_client_tracking" as any), 20000, "Loading client tracking");
    if (error) {
      setErr(error.message);
      toast.error(error.message);
    } else if (data) {
      setSummary(data.summary as Summary);
      setMonthly((data.monthly as MonthRow[]) || []);
      setClients((data.clients as ClientRow[]) || []);
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const chartData = useMemo(
    () => monthly.map((m) => ({ month: monthLabel(m.month), New: Number(m.new_clients), Returning: Number(m.returning_clients) })),
    [monthly],
  );

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return clients.filter((c) => {
      if (filter === "new" && c.status !== "new") return false;
      if (filter === "returning" && c.status !== "returning") return false;
      if (filter === "lapsed" && !(Number(c.days_since_last) > 60)) return false;
      if (q && !`${c.full_name} ${c.country}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [clients, filter, search]);

  const exportCsv = () => {
    const esc = (v: unknown) => csvSafeCell(v);
    const header = ["Client", "Country", "Status", "Sessions", "First session", "Last session", "Days since last session"];
    const lines = rows.map((c) => [c.full_name, c.country, c.status, c.sessions, c.first_session, c.last_session, c.days_since_last].map(esc).join(","));
    const blob = new Blob([[header.map(esc).join(","), ...lines].join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `new-vs-returning-clients-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  if (loading) return <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  if (err && !summary) {
    return (
      <div className="py-16 text-center space-y-3">
        <p className="text-sm text-destructive">{err}</p>
        <Button variant="outline" size="sm" onClick={load}>Retry</Button>
      </div>
    );
  }

  const repeatRate = summary && summary.unique_clients > 0 ? Math.round((Number(summary.repeat_clients) / Number(summary.unique_clients)) * 100) : 0;

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: `All (${clients.length})` },
    { key: "new", label: `New, 1 session (${clients.filter((c) => c.status === "new").length})` },
    { key: "returning", label: `Returning, 2+ sessions (${clients.filter((c) => c.status === "returning").length})` },
    { key: "lapsed", label: `Not seen in 60+ days (${clients.filter((c) => Number(c.days_since_last) > 60).length})` },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <Stat label="Unique clients" value={summary?.unique_clients ?? 0} hint="All time" />
        <Stat label="New, last 30 days" value={summary?.new_last_30d ?? 0} hint="First ever session" />
        <Stat label="Returning, last 30 days" value={summary?.returning_last_30d ?? 0} hint="Had an earlier first session" />
        <Stat label="Came back" value={`${repeatRate}%`} hint={`${summary?.repeat_clients ?? 0} of ${summary?.unique_clients ?? 0} had 2+ sessions`} />
        <Stat label="Not seen in 60+ days" value={summary?.lapsed_60d ?? 0} hint="Possible follow-up" />
      </div>

      <Card>
        <CardHeader><CardTitle className="text-lg">New vs returning clients by month</CardTitle></CardHeader>
        <CardContent>
          {chartData.length === 0 ? (
            <p className="text-center text-muted-foreground py-8 text-sm">No sessions recorded yet.</p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={11} />
                  <YAxis allowDecimals={false} axisLine={false} tickLine={false} fontSize={11} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="New" stackId="a" fill="hsl(var(--primary))" />
                  <Bar dataKey="Returning" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
          <p className="text-[11px] text-muted-foreground mt-3">
            New = the month a person had their first recorded session. Returning = had a session this month but their first one was in an earlier month. A person is matched by email, then phone, then name. Months with no sessions are not shown.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-lg">Clients</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => (
              <Button key={f.key} size="sm" variant={filter === f.key ? "default" : "outline"} onClick={() => setFilter(f.key)}>{f.label}</Button>
            ))}
            <Input className="h-9 w-48 ml-auto" placeholder="Search name or country" value={search} onChange={(e) => setSearch(e.target.value)} />
            <Button size="sm" variant="secondary" onClick={exportCsv} disabled={rows.length === 0}>Export CSV</Button>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead><TableHead>Country</TableHead><TableHead>Status</TableHead>
                  <TableHead>Sessions</TableHead><TableHead>First session</TableHead><TableHead>Last session</TableHead><TableHead>Days since</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.length === 0 ? (
                  <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8 text-sm">No clients match.</TableCell></TableRow>
                ) : rows.map((c, i) => (
                  <TableRow key={`${c.full_name}-${i}`}>
                    <TableCell className="font-medium">{c.full_name}</TableCell>
                    <TableCell>{c.country}</TableCell>
                    <TableCell>
                      <Badge variant={c.status === "returning" ? "default" : "secondary"} className="text-[10px]">{c.status === "returning" ? "Returning" : "New"}</Badge>
                    </TableCell>
                    <TableCell>{c.sessions}</TableCell>
                    <TableCell className="text-xs">{c.first_session}</TableCell>
                    <TableCell className="text-xs">{c.last_session}</TableCell>
                    <TableCell className={Number(c.days_since_last) > 60 ? "text-amber-600 text-xs" : "text-xs"}>{c.days_since_last}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClientTrackingTab;
