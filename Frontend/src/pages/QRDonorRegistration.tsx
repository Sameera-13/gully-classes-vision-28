import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import QRCode from "react-qr-code";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/components/ui/use-toast";
import { Loader2 } from "lucide-react";

export default function QRDonorRegistration() {
  const [loading, setLoading] = useState(false);
  const [qrData, setQrData] = useState<string | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    emailAddress: "",
    address: "",
    profession: "",
    donationType: "clothes",
    clothesQuantity: "",
    clothesDescription: "",
    moneyAmount: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDonationTypeChange = (value: string) => {
    setFormData((prev) => ({ ...prev, donationType: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const isMoney = formData.donationType === "monetary" || formData.donationType === "money";
      const { data, error } = await supabase
        .from("donations")
        .insert([
          {
            donor_name: formData.fullName,
            donor_email: formData.emailAddress,
            donor_phone: formData.phoneNumber,
            donor_address: formData.address,
            amount: isMoney ? parseFloat(formData.moneyAmount) || 0 : 0,
            status: 'completed',
            notes: {
              is_qr_donor: true,
              profession: formData.profession,
              donation_type: formData.donationType,
              clothes_quantity: !isMoney ? parseInt(formData.clothesQuantity) || null : null,
              clothes_description: !isMoney ? formData.clothesDescription : null,
            }
          },
        ])
        .select()
        .single();

      if (error) throw error;

      setQrData(data.id);
      toast({
        title: "Registration Successful!",
        description: "Your unique QR code has been generated. Please save it.",
      });
    } catch (error: any) {
      console.error("Error registering donor:", error);
      toast({
        title: "Registration Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-10 px-4 md:px-0">
      <div className="mb-8 text-center max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gc-800 mb-2">Together, We Can Make a Difference</h1>
        <p className="text-muted-foreground sm:whitespace-nowrap">Your support helps us bring education, hope, and opportunities to underserved communities.</p>
      </div>
      <div className="max-w-2xl mx-auto">

        {qrData ? (
          <Card className="text-center shadow-lg border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Registration Complete!</CardTitle>
              <CardDescription>Please screenshot or save your unique QR code below.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-6">
              <div className="bg-white p-4 rounded-xl shadow-sm border">
                <QRCode value={qrData} size={256} />
              </div>
              <p className="text-sm text-muted-foreground">This QR code contains your unique ID.</p>
              <Button onClick={() => setQrData(null)} variant="outline">Register Another</Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Your Details</CardTitle>
              <CardDescription>All fields are required to generate your QR code.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number</Label>
                    <Input id="phoneNumber" name="phoneNumber" type="tel" value={formData.phoneNumber} onChange={handleChange} required />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="emailAddress">Email Address</Label>
                    <Input id="emailAddress" name="emailAddress" type="email" value={formData.emailAddress} onChange={handleChange} required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea id="address" name="address" value={formData.address} onChange={handleChange} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="profession">Profession</Label>
                  <Input id="profession" name="profession" value={formData.profession} onChange={handleChange} required />
                </div>

                <div className="space-y-3">
                  <Label>Donation Type</Label>
                  <RadioGroup value={formData.donationType} onValueChange={handleDonationTypeChange} className="flex flex-wrap gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="clothes" id="type-clothes" />
                      <Label htmlFor="type-clothes">Clothes</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="monetary" id="type-monetary" />
                      <Label htmlFor="type-monetary">Monetary</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="furniture" id="type-furniture" />
                      <Label htmlFor="type-furniture">Furniture</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="stationery" id="type-stationery" />
                      <Label htmlFor="type-stationery">Stationery</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="others" id="type-others" />
                      <Label htmlFor="type-others">Others</Label>
                    </div>
                  </RadioGroup>
                </div>

                {formData.donationType !== "monetary" && formData.donationType !== "money" && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                    <div className="space-y-2">
                      <Label htmlFor="clothesQuantity">Quantity (approximate number of items)</Label>
                      <Input id="clothesQuantity" name="clothesQuantity" type="number" min="1" value={formData.clothesQuantity} onChange={handleChange} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="clothesDescription">Description (e.g., Men's shirts, tables, pens)</Label>
                      <Textarea id="clothesDescription" name="clothesDescription" value={formData.clothesDescription} onChange={handleChange} required />
                    </div>
                  </div>
                )}

                {(formData.donationType === "monetary" || formData.donationType === "money") && (
                  <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                    <Label htmlFor="moneyAmount">Donation Amount (₹)</Label>
                    <Input id="moneyAmount" name="moneyAmount" type="number" min="1" value={formData.moneyAmount} onChange={handleChange} required />
                  </div>
                )}

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={loading}>
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Submit"}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
