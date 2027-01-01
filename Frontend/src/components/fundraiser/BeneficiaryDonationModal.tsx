import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Heart, Loader2, ShieldCheck, Lock, EyeOff } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import {
  FundraiserCampaign,
  BeneficiarySummary,
  fundraiserService,
  formatINR,
} from "@/services/fundraiserService";
import logo from "@/assets/gully-classes-logo-new.jpg";

interface Props {
  campaign: FundraiserCampaign | null;
  summary: BeneficiarySummary | null;
  onClose: () => void;
  onSuccess: () => void;
}

const PRESET_AMOUNTS = [500, 1000, 2500, 5000, 10000];

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if ((window as unknown as { Razorpay?: unknown }).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function BeneficiaryDonationModal({ campaign, summary, onClose, onSuccess }: Props) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [showAmountPublicly, setShowAmountPublicly] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Reset form whenever a different beneficiary is selected
  useEffect(() => {
    if (campaign) {
      setSelectedAmount(1000);
      setCustomAmount("");
      setMessage("");
      setIsAnonymous(false);
      setShowAmountPublicly(true);
      setSubmitting(false);
    }
  }, [campaign]);

  if (!campaign || !summary) return null;

  const finalAmount = customAmount ? Number(customAmount) : Number(selectedAmount || 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!Number.isFinite(finalAmount) || finalAmount < 100) {
      toast.error("Please enter a valid donation amount (minimum ₹100).");
      return;
    }
    if (!donorName.trim()) {
      toast.error("Please enter your full name.");
      return;
    }
    if (!donorEmail.trim()) {
      toast.error("Please enter your email address for receipt confirmation.");
      return;
    }
    if (!donorPhone.trim()) {
      toast.error("Please enter your phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded) {
        toast.error("Payment gateway failed to load. Please check your internet connection.");
        setSubmitting(false);
        return;
      }

      // Server validates Beneficiary ID + amount and creates a pending record
      const order = await fundraiserService.createBeneficiaryOrder({
        beneficiary_id: campaign.id,
        amount: finalAmount,
        donor_name: donorName.trim(),
        donor_email: donorEmail.trim(),
        donor_phone: donorPhone.trim(),
        message: message.trim() || undefined,
        is_anonymous: isAnonymous,
        show_name_publicly: !isAnonymous,
        show_amount_publicly: showAmountPublicly,
      });

      const options = {
        key: order.key_id || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "Gully Classes Foundation",
        description: `Donation for ${order.beneficiary_name}`,
        image: logo,
        order_id: order.order_id,
        notes: {
          beneficiary_id: order.beneficiary_id,
          beneficiary_name: order.beneficiary_name,
        },
        prefill: {
          name: donorName.trim(),
          email: donorEmail.trim(),
          contact: donorPhone.trim(),
        },
        theme: { color: "#1d4ed8" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verified = await fundraiserService.verifyBeneficiaryPayment(response);
            toast.success(
              `Thank you! ${formatINR(verified.amount)} verified for ${order.beneficiary_name}.`
            );
            onSuccess();
            onClose();
          } catch (err) {
            const msg = err instanceof Error ? err.message : "Verification failed.";
            toast.error(
              `Payment could not be auto-verified: ${msg} If deducted, our server webhook will confirm it shortly.`
            );
          } finally {
            setSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
            toast.info("Payment cancelled.");
          },
        },
      };

      const RazorpayCtor = (window as unknown as {
        Razorpay: new (opts: typeof options) => { open: () => void };
      }).Razorpay;
      const rzp = new RazorpayCtor(options);
      rzp.open();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not initiate payment.";
      toast.error(msg);
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={!!campaign} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg max-h-[92vh] overflow-y-auto p-6">
        <DialogHeader>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold w-fit mb-2 border border-blue-200">
            <Lock className="w-3.5 h-3.5" />
            Beneficiary-Specific Fundraiser
          </div>
          <DialogTitle className="text-xl font-display text-foreground pr-6">
            You are donating for {campaign.title}.
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            This donation is locked to this beneficiary&rsquo;s dedicated fundraiser ID and will be
            tracked separately upon server-verified payment.
          </DialogDescription>
        </DialogHeader>

        {/* Live Beneficiary Mini Tracker */}
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 my-2">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[11px] text-muted-foreground font-medium">Amount Raised</p>
              <p className="text-base font-bold text-emerald-700">{formatINR(summary.raised)}</p>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground font-medium">Target</p>
              <p className="text-base font-bold text-foreground">
                {summary.target > 0 ? formatINR(summary.target) : "Open"}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground font-medium">Remaining</p>
              <p className="text-base font-bold text-blue-700">
                {summary.target > 0 ? formatINR(summary.remaining) : "—"}
              </p>
            </div>
          </div>
          {summary.target > 0 && (
            <>
              <Progress value={summary.percent} className="h-2" />
              <div className="flex justify-between text-[11px] text-muted-foreground">
                <span>{summary.percent}% achieved</span>
                <span>
                  {summary.contributors} verified {summary.contributors === 1 ? "donation" : "donations"}
                </span>
              </div>
            </>
          )}
          <p className="text-[10px] font-mono text-muted-foreground/80 truncate pt-1 border-t border-slate-200">
            Beneficiary ID: {campaign.id}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Amount selection */}
          <div>
            <Label className="text-sm font-semibold mb-2 block">Select Donation Amount (INR)</Label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-2.5">
              {PRESET_AMOUNTS.map((amt) => {
                const active = !customAmount && selectedAmount === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setSelectedAmount(amt);
                      setCustomAmount("");
                    }}
                    className={`py-2 px-2 rounded-lg text-xs font-bold border transition-all ${
                      active
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                        : "bg-white text-foreground border-border hover:border-blue-400"
                    }`}
                  >
                    ₹{amt.toLocaleString("en-IN")}
                  </button>
                );
              })}
            </div>
            <Input
              type="number"
              min={100}
              step={1}
              placeholder="Or enter custom amount (min ₹100)"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                if (e.target.value) setSelectedAmount(null);
              }}
            />
          </div>

          {/* Donor Details */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <Label htmlFor="ben-donor-name">Full Name *</Label>
              <Input
                id="ben-donor-name"
                required
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="Your full name"
              />
            </div>
            <div>
              <Label htmlFor="ben-donor-phone">Phone Number *</Label>
              <Input
                id="ben-donor-phone"
                type="tel"
                required
                value={donorPhone}
                onChange={(e) => setDonorPhone(e.target.value)}
                placeholder="10-digit mobile"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="ben-donor-email">Email Address *</Label>
            <Input
              id="ben-donor-email"
              type="email"
              required
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              placeholder="For payment confirmation & receipt"
            />
          </div>

          <div>
            <Label htmlFor="ben-donor-message">Optional Message / Prayer</Label>
            <Textarea
              id="ben-donor-message"
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share a message of support..."
            />
          </div>

          {/* Privacy switches */}
          <div className="space-y-2.5 rounded-xl bg-muted/50 p-3.5 border border-border/60">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <EyeOff className="w-4 h-4 text-muted-foreground" />
                <Label htmlFor="ben-anon" className="text-sm font-medium cursor-pointer">
                  Donate anonymously (hide my name publicly)
                </Label>
              </div>
              <Switch id="ben-anon" checked={isAnonymous} onCheckedChange={setIsAnonymous} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="ben-show-amt" className="text-sm font-medium cursor-pointer">
                Display donation amount on wall
              </Label>
              <Switch
                id="ben-show-amt"
                checked={showAmountPublicly}
                onCheckedChange={setShowAmountPublicly}
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={submitting || finalAmount < 100}
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base rounded-xl gap-2 shadow-md"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Opening Secure Checkout...
              </>
            ) : (
              <>
                <Heart className="w-4 h-4 fill-current" />
                Donate {finalAmount >= 100 ? formatINR(finalAmount) : ""} Now
              </>
            )}
          </Button>

          <p className="text-[11px] text-muted-foreground flex items-center justify-center gap-1.5 text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            Secured by Razorpay with server-side signature verification.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
