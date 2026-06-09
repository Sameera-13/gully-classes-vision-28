import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Trash2, Edit, Loader2, QrCode } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";

export default function QRDonorsManagement() {
  const [donors, setDonors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const [stats, setStats] = useState({
    totalDonors: 0,
    totalClothes: 0,
    totalMoney: 0,
  });

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [donorToDelete, setDonorToDelete] = useState<string | null>(null);

  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = async () => {
    try {
      const { data, error } = await supabase
        .from("donations")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      
      const qrDonors = (data || []).filter(d => d.notes?.is_qr_donor === true);
      setDonors(qrDonors);

      // Calculate Stats
      if (qrDonors) {
        setStats({
          totalDonors: qrDonors.length,
          totalClothes: qrDonors.reduce((acc, curr) => acc + (curr.notes?.clothes_quantity || 0), 0),
          totalMoney: qrDonors.reduce((acc, curr) => acc + (curr.amount || 0), 0),
        });
      }
    } catch (error) {
      console.error("Error fetching QR donors:", error);
      toast({ title: "Error", description: "Could not load donors.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const filteredDonors = donors.filter(
    (d) =>
      (d.donor_name && d.donor_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (d.donor_phone && d.donor_phone.includes(searchTerm))
  );

  const confirmDelete = (id: string) => {
    setDonorToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!donorToDelete) return;
    
    try {
      const { error } = await supabase.from("donations").delete().eq("id", donorToDelete);
      if (error) throw error;
      
      toast({ title: "Success", description: "Donor record deleted." });
      fetchDonors();
    } catch (error) {
      console.error("Error deleting donor:", error);
      toast({ title: "Error", description: "Could not delete donor.", variant: "destructive" });
    } finally {
      setIsDeleteDialogOpen(false);
      setDonorToDelete(null);
    }
  };

  if (loading) {
    return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">QR Donors Management</h2>
        <p className="text-muted-foreground">Manage donors who registered via the QR Scanner system.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total QR Donors</CardTitle>
            <QrCode className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalDonors}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Clothes Donated</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalClothes} items</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Money Collected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₹{stats.totalMoney.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Donor Directory</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or phone..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Items Donated</TableHead>
                <TableHead>Money Donated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDonors.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                    No donors found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredDonors.map((donor) => (
                  <TableRow key={donor.id}>
                    <TableCell className="whitespace-nowrap">
                      {format(new Date(donor.created_at), "MMM d, yyyy")}
                    </TableCell>
                    <TableCell className="font-medium">{donor.donor_name}</TableCell>
                    <TableCell>{donor.donor_email || '-'}</TableCell>
                    <TableCell>{donor.donor_phone}</TableCell>
                    <TableCell>
                      <Badge className="capitalize" variant={(donor.notes?.donation_type === 'money' || donor.notes?.donation_type === 'monetary') ? 'default' : 'secondary'}>
                        {donor.notes?.donation_type || 'unknown'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {(donor.notes?.donation_type !== 'money' && donor.notes?.donation_type !== 'monetary') ? (
                        <span>{donor.notes?.clothes_quantity} items</span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {(donor.notes?.donation_type === 'money' || donor.notes?.donation_type === 'monetary') ? (
                        <span className="font-semibold text-green-600">₹{donor.amount}</span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => window.open(`/donor-profile/${donor.id}`, '_blank')}>
                        <QrCode className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-700" onClick={() => confirmDelete(donor.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this donor? This action cannot be undone and will invalidate their QR code.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
