import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Heart, Plus } from "lucide-react";

export function ManualDonorModal({ onSuccess }: { onSuccess: () => void }) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        pan: "",
        address: "",
        amount: "",
        donationType: "general"
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSelectChange = (value: string) => {
        setFormData(prev => ({ ...prev, donationType: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (!formData.fullName || !formData.email || !formData.phone || !formData.address || !formData.amount) {
            toast.error("Please fill in all required fields");
            return;
        }

        const amountNum = parseFloat(formData.amount);
        if (isNaN(amountNum) || amountNum <= 0) {
            toast.error("Please enter a valid amount");
            return;
        }

        setLoading(true);

        try {
            // Mark source as admin and status as success immediately for manual entries
            const { error } = await supabase.from('donations').insert({
                donor_name: formData.fullName,
                donor_email: formData.email,
                donor_phone: formData.phone,
                donor_pan: formData.pan,
                donor_address: formData.address,
                amount: amountNum,
                is_zakat: formData.donationType === "zakat",
                type: formData.donationType,
                status: "success",
                payment_method: "manual",
                source: "admin", // Explicitly marking the source
                currency: "INR"
            });

            if (error) throw error;

            toast.success("Donor added successfully");
            setOpen(false);
            setFormData({
                fullName: "",
                email: "",
                phone: "",
                pan: "",
                address: "",
                amount: "",
                donationType: "general"
            });
            onSuccess();
        } catch (error: any) {
            console.error("Error adding donor:", error);
            toast.error(error.message || "Failed to add donor");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shadow-lg hover:shadow-emerald-600/20 transition-all font-bold">
                    <Plus className="w-4 h-4" />
                    Add Donor
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-2xl font-display">
                        <Heart className="w-5 h-5 text-emerald-600 fill-emerald-600" />
                        Add Donor Entry
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="fullName" className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Full Name *</Label>
                            <Input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="John Doe" required className="bg-gray-50/50" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Email *</Label>
                            <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required className="bg-gray-50/50" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="phone" className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Phone *</Label>
                            <Input id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" required className="bg-gray-50/50" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="pan" className="text-xs uppercase tracking-wider font-bold text-muted-foreground">PAN Card (Optional)</Label>
                            <Input id="pan" name="pan" value={formData.pan} onChange={handleChange} placeholder="ABCDE1234F" className="uppercase bg-gray-50/50" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="address" className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Address *</Label>
                        <Textarea id="address" name="address" value={formData.address} onChange={handleChange} placeholder="Full Address for tax receipt..." required className="bg-gray-50/50 min-h-[80px]" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="amount" className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Amount (₹) *</Label>
                            <Input id="amount" name="amount" type="number" value={formData.amount} onChange={handleChange} placeholder="500" required className="bg-emerald-50/30 border-emerald-100 font-bold text-emerald-700" />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Donation Type *</Label>
                            <Select value={formData.donationType} onValueChange={handleSelectChange}>
                                <SelectTrigger className="bg-gray-50/50">
                                    <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="general">General</SelectItem>
                                    <SelectItem value="zakat">Zakat</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="pt-4">
                        <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 h-12 font-bold text-lg shadow-lg shadow-emerald-600/20" disabled={loading}>
                            {loading ? "Processing..." : "Confirm & Save Entry"}
                        </Button>
                        <p className="text-[10px] text-center text-muted-foreground mt-4 uppercase tracking-widest font-bold">
                            * Manual entry will be synced across all trackers in real-time
                        </p>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
