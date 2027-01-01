import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Plus,
  Download,
  Pencil,
  Trash2,
  Loader2,
  Search,
  Target,
  Users,
  IndianRupee,
  TrendingUp,
  AlertTriangle,
  Settings,
  Megaphone,
  ExternalLink,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  fundraiserService,
  FundraiserDonor,
  FundraiserCampaign,
  FundraiserSettings,
  DonationAuditEntry,
  DEFAULT_SETTINGS,
  DONATION_CATEGORIES,
  SupporterType,
  DonationStatus,
  CampaignStatus,
  formatINR,
  exportDonorsToCSV,
  isMissingTableError,
} from "@/services/fundraiserService";

const emptyDonorForm = () => ({
  donor_name: "",
  donor_email: "",
  donor_phone: "",
  transaction_id: "",
  amount: "",
  donation_date: new Date().toISOString().slice(0, 10),
  category: DONATION_CATEGORIES[0],
  campaign_id: "none",
  message: "",
  is_anonymous: false,
  show_name_publicly: true,
  show_amount_publicly: true,
  supporter_type: "one_time" as SupporterType,
  status: "verified" as DonationStatus,
});

const emptyCampaignForm = () => ({
  title: "",
  description: "",
  image_url: "",
  document_name: "",
  target_amount: "0",
  status: "active" as CampaignStatus,
  display_order: "0",
});

export default function FundraiserManagement() {
  const [loading, setLoading] = useState(true);
  const [missingTable, setMissingTable] = useState(false);

  const [settings, setSettings] = useState<FundraiserSettings>(DEFAULT_SETTINGS);
  const [settingsForm, setSettingsForm] = useState({
    goal_amount: String(DEFAULT_SETTINGS.goal_amount),
    headline: DEFAULT_SETTINGS.headline,
    description: DEFAULT_SETTINGS.description,
  });
  const [savingSettings, setSavingSettings] = useState(false);

  const [campaigns, setCampaigns] = useState<FundraiserCampaign[]>([]);
  const [donors, setDonors] = useState<FundraiserDonor[]>([]);
  const [auditLogs, setAuditLogs] = useState<DonationAuditEntry[]>([]);

  // Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterMinAmount, setFilterMinAmount] = useState("");
  const [filterMaxAmount, setFilterMaxAmount] = useState("");
  const [filterCampaign, setFilterCampaign] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  // Donor modal
  const [donorModalOpen, setDonorModalOpen] = useState(false);
  const [editingDonor, setEditingDonor] = useState<FundraiserDonor | null>(null);
  const [donorForm, setDonorForm] = useState(emptyDonorForm());
  const [savingDonor, setSavingDonor] = useState(false);
  const [deleteDonorId, setDeleteDonorId] = useState<string | null>(null);

  // Campaign modal
  const [campaignModalOpen, setCampaignModalOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<FundraiserCampaign | null>(null);
  const [campaignForm, setCampaignForm] = useState(emptyCampaignForm());
  const [savingCampaign, setSavingCampaign] = useState(false);
  const [deleteCampaignId, setDeleteCampaignId] = useState<string | null>(null);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    setLoading(true);
    try {
      const settingsRes = await fundraiserService.getAdminSettings();
      if (settingsRes.missingTable) {
        setMissingTable(true);
        setLoading(false);
        return;
      }
      setMissingTable(false);
      setSettings(settingsRes.data);
      setSettingsForm({
        goal_amount: String(settingsRes.data.goal_amount),
        headline: settingsRes.data.headline,
        description: settingsRes.data.description,
      });

      const [cData, dData, aData] = await Promise.all([
        fundraiserService.getAdminCampaigns(),
        fundraiserService.getAdminDonors(),
        fundraiserService.getDonationAuditLog(),
      ]);
      setCampaigns(cData);
      setDonors(dData);
      setAuditLogs(aData);
    } catch (err) {
      if (isMissingTableError(err)) {
        setMissingTable(true);
      } else {
        console.error("Failed to load fundraiser data:", err);
        toast.error("Failed to load fundraiser records.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Summary metrics (only VERIFIED donations count toward public fundraiser stats)
  const verifiedDonors = useMemo(
    () => donors.filter((d) => d.status === "verified"),
    [donors]
  );
  const totalRaised = useMemo(
    () => verifiedDonors.reduce((sum, d) => sum + Number(d.amount || 0), 0),
    [verifiedDonors]
  );
  const totalDonationsCount = donors.length;
  const verifiedCount = verifiedDonors.length;
  const goalAmount = Math.max(Number(settings.goal_amount || 1), 1);
  const progressPercent = Math.min(100, Math.round((totalRaised / goalAmount) * 100));

  const campaignMap = useMemo(
    () => new Map(campaigns.map((c) => [c.id, c.title])),
    [campaigns]
  );

  // Separate verified totals strictly per Beneficiary ID
  const beneficiaryTotals = useMemo(() => {
    const totals = new Map<string, { raised: number; donors: number; pending: number }>();
    for (const d of donors) {
      if (!d.campaign_id) continue;
      const entry = totals.get(d.campaign_id) || { raised: 0, donors: 0, pending: 0 };
      if (d.status === "verified") {
        entry.raised += Number(d.amount || 0);
        entry.donors += 1;
      } else if (d.status === "pending") {
        entry.pending += 1;
      }
      totals.set(d.campaign_id, entry);
    }
    return campaigns.map((c) => {
      const t = totals.get(c.id) || { raised: 0, donors: 0, pending: 0 };
      const target = Math.max(0, Number(c.target_amount || 0));
      const remaining = target > 0 ? Math.max(0, target - t.raised) : 0;
      const percent = target > 0 ? Math.min(100, Math.round((t.raised / target) * 100)) : 0;
      return { campaign: c, ...t, target, remaining, percent };
    });
  }, [campaigns, donors]);

  // Filtered donors
  const filteredDonors = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return donors.filter((d) => {
      if (q) {
        const hay = [
          d.donor_name,
          d.donor_email,
          d.donor_phone,
          d.transaction_id,
          d.category,
          d.message,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filterDate && d.donation_date !== filterDate) return false;
      if (filterMinAmount && Number(d.amount) < Number(filterMinAmount)) return false;
      if (filterMaxAmount && Number(d.amount) > Number(filterMaxAmount)) return false;
      if (filterCampaign !== "all") {
        if (filterCampaign === "none" && d.campaign_id) return false;
        if (filterCampaign !== "none" && d.campaign_id !== filterCampaign) return false;
      }
      if (filterStatus !== "all" && d.status !== filterStatus) return false;
      return true;
    });
  }, [donors, searchTerm, filterDate, filterMinAmount, filterMaxAmount, filterCampaign, filterStatus]);

  // --- Handlers: Settings ---
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const goal = Number(settingsForm.goal_amount);
    if (!goal || goal <= 0) {
      toast.error("Please enter a valid positive fundraising goal.");
      return;
    }
    if (!settingsForm.headline.trim()) {
      toast.error("Headline is required.");
      return;
    }
    setSavingSettings(true);
    try {
      const updated = await fundraiserService.saveSettings({
        id: 1,
        goal_amount: goal,
        headline: settingsForm.headline.trim(),
        description: settingsForm.description.trim(),
      });
      setSettings(updated);
      toast.success("Fundraiser overview settings saved.");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to save settings.");
    } finally {
      setSavingSettings(false);
    }
  };

  // --- Handlers: Donors ---
  const openAddDonor = () => {
    setEditingDonor(null);
    setDonorForm(emptyDonorForm());
    setDonorModalOpen(true);
  };

  const openEditDonor = (donor: FundraiserDonor) => {
    setEditingDonor(donor);
    setDonorForm({
      donor_name: donor.donor_name,
      donor_email: donor.donor_email || "",
      donor_phone: donor.donor_phone || "",
      transaction_id: donor.transaction_id || "",
      amount: String(donor.amount),
      donation_date: donor.donation_date,
      category: donor.category,
      campaign_id: donor.campaign_id || "none",
      message: donor.message || "",
      is_anonymous: donor.is_anonymous,
      show_name_publicly: donor.show_name_publicly,
      show_amount_publicly: donor.show_amount_publicly,
      supporter_type: donor.supporter_type,
      status: donor.status,
    });
    setDonorModalOpen(true);
  };

  const handleSaveDonor = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = donorForm.donor_name.trim();
    const amount = Number(donorForm.amount);
    const txn = donorForm.transaction_id.trim();
    const email = donorForm.donor_email.trim();

    if (!name) {
      toast.error("Donor name is required.");
      return;
    }
    if (!amount || amount <= 0) {
      toast.error("Donation amount must be greater than zero.");
      return;
    }
    if (!donorForm.donation_date) {
      toast.error("Please select a donation date.");
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (txn) {
      const duplicate = donors.find(
        (d) => d.transaction_id === txn && d.id !== editingDonor?.id
      );
      if (duplicate) {
        toast.error("A donation with this Transaction ID already exists.");
        return;
      }
    }

    const payload = {
      donor_name: name,
      donor_email: email || null,
      donor_phone: donorForm.donor_phone.trim() || null,
      transaction_id: txn || null,
      amount,
      donation_date: donorForm.donation_date,
      category: donorForm.category,
      campaign_id: donorForm.campaign_id === "none" ? null : donorForm.campaign_id,
      message: donorForm.message.trim() || null,
      is_anonymous: donorForm.is_anonymous,
      show_name_publicly: donorForm.is_anonymous ? false : donorForm.show_name_publicly,
      show_amount_publicly: donorForm.show_amount_publicly,
      supporter_type: donorForm.supporter_type,
      status: donorForm.status,
    };

    setSavingDonor(true);
    try {
      if (editingDonor) {
        const updated = await fundraiserService.updateDonor(editingDonor.id, payload);
        setDonors((prev) => prev.map((d) => (d.id === updated.id ? updated : d)));
        toast.success("Donor record updated.");
      } else {
        const created = await fundraiserService.addDonor(payload);
        setDonors((prev) => [created, ...prev]);
        toast.success("Donor record added.");
      }
      setDonorModalOpen(false);
    } catch (err: any) {
      console.error(err);
      if (err?.code === "23505") {
        toast.error("Duplicate Transaction ID. This donation is already recorded.");
      } else {
        toast.error(err.message || "Failed to save donor record.");
      }
    } finally {
      setSavingDonor(false);
    }
  };

  const confirmDeleteDonor = async () => {
    if (!deleteDonorId) return;
    try {
      await fundraiserService.deleteDonor(deleteDonorId);
      setDonors((prev) => prev.filter((d) => d.id !== deleteDonorId));
      toast.success("Donor record deleted.");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to delete donor record.");
    } finally {
      setDeleteDonorId(null);
    }
  };

  // --- Handlers: Campaigns ---
  const openAddCampaign = () => {
    setEditingCampaign(null);
    setCampaignForm(emptyCampaignForm());
    setCampaignModalOpen(true);
  };

  const openEditCampaign = (c: FundraiserCampaign) => {
    setEditingCampaign(c);
    setCampaignForm({
      title: c.title,
      description: c.description,
      image_url: c.image_url || "",
      document_name: c.document_name || "",
      target_amount: String(c.target_amount ?? 0),
      status: c.status,
      display_order: String(c.display_order ?? 0),
    });
    setCampaignModalOpen(true);
  };

  const handleSaveCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    const target = Number(campaignForm.target_amount || 0);
    if (!campaignForm.title.trim() || !campaignForm.description.trim()) {
      toast.error("Campaign title and description are required.");
      return;
    }
    if (isNaN(target) || target < 0) {
      toast.error("Target amount cannot be negative.");
      return;
    }
    setSavingCampaign(true);
    try {
      const saved = await fundraiserService.upsertCampaign({
        id: editingCampaign?.id,
        title: campaignForm.title.trim(),
        description: campaignForm.description.trim(),
        image_url: campaignForm.image_url.trim() || null,
        document_name: campaignForm.document_name.trim() || null,
        target_amount: target,
        status: campaignForm.status,
        display_order: Number(campaignForm.display_order || 0),
      });
      if (editingCampaign) {
        setCampaigns((prev) => prev.map((c) => (c.id === saved.id ? saved : c)));
        toast.success("Campaign updated.");
      } else {
        setCampaigns((prev) => [...prev, saved]);
        toast.success("Campaign created.");
      }
      setCampaignModalOpen(false);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to save campaign.");
    } finally {
      setSavingCampaign(false);
    }
  };

  const confirmDeleteCampaign = async () => {
    if (!deleteCampaignId) return;
    try {
      await fundraiserService.deleteCampaign(deleteCampaignId);
      setCampaigns((prev) => prev.filter((c) => c.id !== deleteCampaignId));
      setDonors((prev) =>
        prev.map((d) => (d.campaign_id === deleteCampaignId ? { ...d, campaign_id: null } : d))
      );
      toast.success("Campaign deleted.");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to delete campaign.");
    } finally {
      setDeleteCampaignId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Fundraiser &amp; Donors
          </h2>
          <p className="text-muted-foreground">
            Manage verified donors, public privacy controls, campaigns, and fundraising goals.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/fundraiser" target="_blank">
            <Button variant="outline" className="gap-2">
              <ExternalLink className="w-4 h-4" />
              View Live Page
            </Button>
          </Link>
          <Button
            variant="outline"
            onClick={() => exportDonorsToCSV(filteredDonors, campaigns)}
            disabled={filteredDonors.length === 0 || missingTable}
            className="gap-2"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
          <Button onClick={openAddDonor} disabled={missingTable} className="btn-primary gap-2">
            <Plus className="w-4 h-4" />
            Add Donor
          </Button>
        </div>
      </div>

      {missingTable && (
        <Card className="border-amber-300 bg-amber-50">
          <CardContent className="p-6 flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="font-bold text-amber-900">
                Database setup required for Fundraiser &amp; Donor Transparency
              </h3>
              <p className="text-sm text-amber-800">
                Run <code>Frontend/fundraiser_setup.sql</code> in your Supabase SQL Editor to create
                the <code>fundraiser_settings</code>, <code>fundraiser_campaigns</code>, and{" "}
                <code>fundraiser_donors</code> tables plus the privacy-safe public view and RLS
                policies. Once created, refresh this page.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <IndianRupee className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Total Verified Raised</p>
              <p className="text-2xl font-bold font-display text-gray-900">
                {formatINR(totalRaised)}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Verified Donors</p>
              <p className="text-2xl font-bold font-display text-gray-900">{verifiedCount}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-secondary/20 text-secondary-dark flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Fundraising Goal</p>
              <p className="text-2xl font-bold font-display text-gray-900">
                {formatINR(goalAmount)}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-primary" /> Goal Progress
              </span>
              <span className="text-sm font-bold text-primary">{progressPercent}%</span>
            </div>
            <Progress value={progressPercent} className="h-2.5 mb-2" />
            <p className="text-xs text-muted-foreground">
              {totalDonationsCount} total records ({totalDonationsCount - verifiedCount} pending/rejected)
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="donors" className="space-y-6">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="donors" className="gap-2">
            <Users className="w-4 h-4" />
            Donors ({donors.length})
          </TabsTrigger>
          <TabsTrigger value="beneficiaries" className="gap-2">
            <IndianRupee className="w-4 h-4" />
            Beneficiary Totals ({beneficiaryTotals.length})
          </TabsTrigger>
          <TabsTrigger value="campaigns" className="gap-2">
            <Megaphone className="w-4 h-4" />
            Campaigns ({campaigns.length})
          </TabsTrigger>
          <TabsTrigger value="audit" className="gap-2">
            <TrendingUp className="w-4 h-4" />
            Audit History ({auditLogs.length})
          </TabsTrigger>
          <TabsTrigger value="settings" className="gap-2">
            <Settings className="w-4 h-4" />
            Overview Settings
          </TabsTrigger>
        </TabsList>

        {/* TAB: BENEFICIARY-WISE TOTALS */}
        <TabsContent value="beneficiaries">
          <Card>
            <CardHeader>
              <CardTitle>Beneficiary-Wise Verified Collection Summary</CardTitle>
              <CardDescription>
                Totals count ONLY verified donations linked to each beneficiary&rsquo;s unique ID.
                Pending or rejected transactions are excluded.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Beneficiary</TableHead>
                    <TableHead>Beneficiary ID</TableHead>
                    <TableHead className="text-right">Verified Raised</TableHead>
                    <TableHead className="text-right">Target</TableHead>
                    <TableHead className="text-right">Remaining</TableHead>
                    <TableHead className="w-40">Progress</TableHead>
                    <TableHead className="text-center">Verified Donors</TableHead>
                    <TableHead className="text-center">Pending</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {beneficiaryTotals.length > 0 ? (
                    beneficiaryTotals.map((row) => (
                      <TableRow key={row.campaign.id}>
                        <TableCell className="font-semibold">{row.campaign.title}</TableCell>
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          {row.campaign.id.slice(0, 12)}…
                        </TableCell>
                        <TableCell className="text-right font-bold text-emerald-700">
                          {formatINR(row.raised)}
                        </TableCell>
                        <TableCell className="text-right">
                          {row.target > 0 ? formatINR(row.target) : "Open"}
                        </TableCell>
                        <TableCell className="text-right">
                          {row.target > 0 ? formatINR(row.remaining) : "—"}
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <Progress value={row.percent} className="h-2" />
                            <span className="text-[11px] text-muted-foreground">
                              {row.target > 0 ? `${row.percent}%` : "Open"}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center font-semibold">{row.donors}</TableCell>
                        <TableCell className="text-center">
                          {row.pending > 0 ? (
                            <Badge variant="outline" className="text-amber-700 border-amber-300 bg-amber-50">
                              {row.pending}
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground text-xs">0</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                        No beneficiary campaigns added yet.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB: AUDIT HISTORY */}
        <TabsContent value="audit">
          <Card>
            <CardHeader>
              <CardTitle>Donation Verification &amp; Audit History</CardTitle>
              <CardDescription>
                Automatic log of donations created, verified, updated, or flagged by webhooks or admins.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Beneficiary</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Status Change</TableHead>
                    <TableHead>Actor</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditLogs.length > 0 ? (
                    auditLogs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="text-xs whitespace-nowrap">
                          {new Date(log.created_at).toLocaleString()}
                        </TableCell>
                        <TableCell className="text-xs font-medium">
                          {log.campaign_id ? campaignMap.get(log.campaign_id) || log.campaign_id.slice(0, 8) : "General"}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize text-xs">
                            {log.action}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs">
                          {log.previous_status ? `${log.previous_status} → ` : ""}
                          <span className="font-semibold">{log.new_status || "—"}</span>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">{log.actor}</TableCell>
                        <TableCell className="text-[11px] font-mono text-muted-foreground max-w-xs truncate">
                          {JSON.stringify(log.details || {})}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No audit events recorded yet. Run the updated <code>fundraiser_setup.sql</code> to enable automatic audit logging.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 1: DONORS */}
        <TabsContent value="donors" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Filter Donor Records</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              <div className="relative lg:col-span-2">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
                <Input
                  placeholder="Search name, email, txn ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                aria-label="Filter by date"
              />
              <Input
                type="number"
                placeholder="Min ₹"
                value={filterMinAmount}
                onChange={(e) => setFilterMinAmount(e.target.value)}
                min={0}
              />
              <Input
                type="number"
                placeholder="Max ₹"
                value={filterMaxAmount}
                onChange={(e) => setFilterMaxAmount(e.target.value)}
                min={0}
              />
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterCampaign} onValueChange={setFilterCampaign}>
                <SelectTrigger className="lg:col-span-2">
                  <SelectValue placeholder="All Campaigns" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Campaigns</SelectItem>
                  <SelectItem value="none">General (No Campaign)</SelectItem>
                  {campaigns.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                variant="ghost"
                onClick={() => {
                  setSearchTerm("");
                  setFilterDate("");
                  setFilterMinAmount("");
                  setFilterMaxAmount("");
                  setFilterCampaign("all");
                  setFilterStatus("all");
                }}
                className="text-muted-foreground"
              >
                Reset Filters
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Donor</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Category / Campaign</TableHead>
                    <TableHead>Privacy</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDonors.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                        No donor records found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredDonors.map((d) => (
                      <TableRow key={d.id}>
                        <TableCell>
                          <div className="font-semibold text-gray-900">{d.donor_name}</div>
                          {d.donor_email && (
                            <div className="text-xs text-muted-foreground">{d.donor_email}</div>
                          )}
                          {d.transaction_id && (
                            <div className="text-[11px] font-mono text-muted-foreground">
                              Txn: {d.transaction_id}
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="font-bold text-primary">
                          {formatINR(Number(d.amount))}
                        </TableCell>
                        <TableCell className="text-sm">{d.donation_date}</TableCell>
                        <TableCell>
                          <div className="text-sm font-medium">{d.category}</div>
                          {d.campaign_id && (
                            <div className="text-xs text-muted-foreground">
                              {campaignMap.get(d.campaign_id) || "Campaign"}
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {d.is_anonymous ? (
                              <Badge variant="outline">Anonymous</Badge>
                            ) : d.show_name_publicly ? (
                              <Badge variant="secondary">Name Public</Badge>
                            ) : (
                              <Badge variant="outline">Name Hidden</Badge>
                            )}
                            {!d.show_amount_publicly && (
                              <Badge variant="outline">Amount Hidden</Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={`capitalize ${
                              d.status === "verified"
                                ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                                : d.status === "pending"
                                ? "bg-amber-100 text-amber-800 hover:bg-amber-100"
                                : "bg-red-100 text-red-800 hover:bg-red-100"
                            }`}
                          >
                            {d.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right space-x-1 whitespace-nowrap">
                          <Button size="icon" variant="ghost" onClick={() => openEditDonor(d)}>
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => setDeleteDonorId(d.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 2: CAMPAIGNS */}
        <TabsContent value="campaigns" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={openAddCampaign} disabled={missingTable} className="btn-primary gap-2">
              <Plus className="w-4 h-4" />
              Add Campaign
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {campaigns.length === 0 ? (
              <Card className="col-span-full">
                <CardContent className="py-12 text-center text-muted-foreground">
                  No campaigns created yet. Click &ldquo;Add Campaign&rdquo; to launch one.
                </CardContent>
              </Card>
            ) : (
              campaigns.map((c) => {
                const raised = verifiedDonors
                  .filter((d) => d.campaign_id === c.id)
                  .reduce((s, d) => s + Number(d.amount), 0);
                const pct = Math.min(100, Math.round((raised / Math.max(c.target_amount, 1)) * 100));
                return (
                  <Card key={c.id} className="flex flex-col">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg">{c.title}</CardTitle>
                        <Badge className="capitalize">{c.status}</Badge>
                      </div>
                      <CardDescription className="line-clamp-2">{c.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="mt-auto space-y-3">
                      <Progress value={pct} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{formatINR(raised)} raised</span>
                        <span>Goal: {formatINR(c.target_amount)}</span>
                      </div>
                      <div className="flex justify-end gap-2 pt-2 border-t">
                        <Button size="sm" variant="outline" onClick={() => openEditCampaign(c)}>
                          <Pencil className="w-3.5 h-3.5 mr-1" /> Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-red-600"
                          onClick={() => setDeleteCampaignId(c.id)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>
        </TabsContent>

        {/* TAB 3: SETTINGS */}
        <TabsContent value="settings">
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>Fundraiser Overview Settings</CardTitle>
              <CardDescription>
                Update the headline, description, and target fundraising goal shown on{" "}
                <code>/fundraiser</code>.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveSettings} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="goal_amount">Fundraising Goal (INR)</Label>
                  <Input
                    id="goal_amount"
                    type="number"
                    min={1}
                    required
                    value={settingsForm.goal_amount}
                    onChange={(e) =>
                      setSettingsForm((prev) => ({ ...prev, goal_amount: e.target.value }))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="headline">Banner Headline</Label>
                  <Input
                    id="headline"
                    required
                    value={settingsForm.headline}
                    onChange={(e) =>
                      setSettingsForm((prev) => ({ ...prev, headline: e.target.value }))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Banner Description</Label>
                  <Textarea
                    id="description"
                    rows={3}
                    value={settingsForm.description}
                    onChange={(e) =>
                      setSettingsForm((prev) => ({ ...prev, description: e.target.value }))
                    }
                  />
                </div>
                <Button type="submit" disabled={savingSettings || missingTable} className="btn-primary">
                  {savingSettings && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Save Settings
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* ADD / EDIT DONOR MODAL */}
      <Dialog open={donorModalOpen} onOpenChange={setDonorModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingDonor ? "Edit Donor Record" : "Add New Donor"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveDonor} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="donor_name">Donor Name *</Label>
                <Input
                  id="donor_name"
                  required
                  value={donorForm.donor_name}
                  onChange={(e) => setDonorForm((p) => ({ ...p, donor_name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Donation Amount (INR) *</Label>
                <Input
                  id="amount"
                  type="number"
                  min={1}
                  step="0.01"
                  required
                  value={donorForm.amount}
                  onChange={(e) => setDonorForm((p) => ({ ...p, amount: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="donation_date">Donation Date *</Label>
                <Input
                  id="donation_date"
                  type="date"
                  required
                  value={donorForm.donation_date}
                  onChange={(e) => setDonorForm((p) => ({ ...p, donation_date: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={donorForm.category}
                  onValueChange={(v) => setDonorForm((p) => ({ ...p, category: v }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DONATION_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="donor_email">Email (private, never public)</Label>
                <Input
                  id="donor_email"
                  type="email"
                  value={donorForm.donor_email}
                  onChange={(e) => setDonorForm((p) => ({ ...p, donor_email: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="donor_phone">Phone (private, never public)</Label>
                <Input
                  id="donor_phone"
                  value={donorForm.donor_phone}
                  onChange={(e) => setDonorForm((p) => ({ ...p, donor_phone: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="transaction_id">Transaction ID (private, duplicate-checked)</Label>
                <Input
                  id="transaction_id"
                  value={donorForm.transaction_id}
                  onChange={(e) => setDonorForm((p) => ({ ...p, transaction_id: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Campaign</Label>
                <Select
                  value={donorForm.campaign_id}
                  onValueChange={(v) => setDonorForm((p) => ({ ...p, campaign_id: v }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">General (No Campaign)</SelectItem>
                    {campaigns.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Supporter Type</Label>
                <Select
                  value={donorForm.supporter_type}
                  onValueChange={(v) =>
                    setDonorForm((p) => ({ ...p, supporter_type: v as SupporterType }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="one_time">One-time</SelectItem>
                    <SelectItem value="monthly">Monthly Supporter</SelectItem>
                    <SelectItem value="corporate">Corporate Supporter</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Verification Status</Label>
                <Select
                  value={donorForm.status}
                  onValueChange={(v) => setDonorForm((p) => ({ ...p, status: v as DonationStatus }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="verified">Verified (Counts &amp; Public)</SelectItem>
                    <SelectItem value="pending">Pending (Hidden)</SelectItem>
                    <SelectItem value="rejected">Rejected (Hidden)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Optional Donor Message / Note</Label>
              <Textarea
                id="message"
                rows={2}
                value={donorForm.message}
                onChange={(e) => setDonorForm((p) => ({ ...p, message: e.target.value }))}
              />
            </div>

            <div className="rounded-xl border p-4 space-y-3 bg-muted/30">
              <div className="flex items-center justify-between">
                <Label htmlFor="is_anonymous" className="cursor-pointer">
                  Mark Donor as Anonymous
                </Label>
                <Switch
                  id="is_anonymous"
                  checked={donorForm.is_anonymous}
                  onCheckedChange={(checked) =>
                    setDonorForm((p) => ({
                      ...p,
                      is_anonymous: checked,
                      show_name_publicly: checked ? false : p.show_name_publicly,
                    }))
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="show_name_publicly" className="cursor-pointer">
                  Allow Public Display of Donor Name
                </Label>
                <Switch
                  id="show_name_publicly"
                  disabled={donorForm.is_anonymous}
                  checked={!donorForm.is_anonymous && donorForm.show_name_publicly}
                  onCheckedChange={(checked) =>
                    setDonorForm((p) => ({ ...p, show_name_publicly: checked }))
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="show_amount_publicly" className="cursor-pointer">
                  Allow Public Display of Donation Amount
                </Label>
                <Switch
                  id="show_amount_publicly"
                  checked={donorForm.show_amount_publicly}
                  onCheckedChange={(checked) =>
                    setDonorForm((p) => ({ ...p, show_amount_publicly: checked }))
                  }
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDonorModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={savingDonor} className="btn-primary">
                {savingDonor && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {editingDonor ? "Save Changes" : "Add Donor"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* ADD / EDIT CAMPAIGN MODAL */}
      <Dialog open={campaignModalOpen} onOpenChange={setCampaignModalOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingCampaign ? "Edit Campaign" : "Add Campaign"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveCampaign} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="c_title">Title *</Label>
              <Input
                id="c_title"
                required
                value={campaignForm.title}
                onChange={(e) => setCampaignForm((p) => ({ ...p, title: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="c_desc">Description *</Label>
              <Textarea
                id="c_desc"
                rows={3}
                required
                value={campaignForm.description}
                onChange={(e) => setCampaignForm((p) => ({ ...p, description: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="c_img">Photo / Image URL</Label>
              <Input
                id="c_img"
                placeholder="Paste image URL (https://...)"
                value={campaignForm.image_url}
                onChange={(e) => setCampaignForm((p) => ({ ...p, image_url: e.target.value }))}
              />
              {campaignForm.image_url && (
                <img
                  src={campaignForm.image_url}
                  alt="Campaign preview"
                  className="w-full h-32 object-cover rounded-lg border mt-2"
                />
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="c_doc">Case Document Label (optional)</Label>
              <Input
                id="c_doc"
                placeholder="e.g. Case 1 - Muzaffar Arab.docx"
                value={campaignForm.document_name}
                onChange={(e) => setCampaignForm((p) => ({ ...p, document_name: e.target.value }))}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="c_target">Target Amount (INR, 0 if open)</Label>
                <Input
                  id="c_target"
                  type="number"
                  min={0}
                  value={campaignForm.target_amount}
                  onChange={(e) => setCampaignForm((p) => ({ ...p, target_amount: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select
                  value={campaignForm.status}
                  onValueChange={(v) => setCampaignForm((p) => ({ ...p, status: v as CampaignStatus }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setCampaignModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={savingCampaign} className="btn-primary">
                {savingCampaign && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Save Campaign
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* DELETE CONFIRMATIONS */}
      <AlertDialog open={!!deleteDonorId} onOpenChange={(o) => !o && setDeleteDonorId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete donor record?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes the donation record and immediately updates the public
              fundraiser totals.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDeleteDonor} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={!!deleteCampaignId} onOpenChange={(o) => !o && setDeleteCampaignId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete campaign?</AlertDialogTitle>
            <AlertDialogDescription>
              Donors linked to this campaign will be moved to General (their donation records are
              preserved).
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDeleteCampaign}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
