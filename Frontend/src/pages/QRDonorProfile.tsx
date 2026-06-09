import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowLeft, User, Phone, MapPin, Briefcase, Calendar, Gift, Mail } from "lucide-react";
import { format } from "date-fns";

export default function QRDonorProfile() {
  const { id } = useParams<{ id: string }>();
  const [donor, setDonor] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDonor() {
      if (!id) return;
      try {
        const { data, error } = await supabase
        .from("donations")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      
      if (data) {
        // Map back to the expected format
        setDonor({
          id: data.id,
          full_name: data.donor_name,
          email: data.donor_email,
          phone_number: data.donor_phone,
          address: data.donor_address,
          profession: data.notes?.profession,
          donation_type: data.notes?.donation_type,
          clothes_quantity: data.notes?.clothes_quantity,
          clothes_description: data.notes?.clothes_description,
          money_amount: data.amount,
          created_at: data.created_at
        });
      }
      } catch (err: any) {
        console.error("Error fetching donor profile:", err);
        setError("Donor profile not found or invalid QR code.");
      } finally {
        setLoading(false);
      }
    }

    fetchDonor();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !donor) {
    return (
      <div className="container mx-auto py-20 text-center">
        <h2 className="text-2xl font-bold text-red-500 mb-4">Error</h2>
        <p className="text-muted-foreground mb-8">{error}</p>
        <Link to="/">
          <Button>Return Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10 px-4 md:px-0">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Link to="/">
            <Button variant="ghost" className="pl-0 text-muted-foreground hover:text-primary">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
            </Button>
          </Link>
        </div>

        <Card className="shadow-lg border-t-4 border-t-primary">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-4">
              <User className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-3xl text-gc-800">{donor.full_name}</CardTitle>
            <CardDescription className="text-lg">Donor Profile</CardDescription>
            <div className="mt-2">
              <Badge variant={(donor.donation_type === 'money' || donor.donation_type === 'monetary') ? 'default' : 'secondary'} className="text-sm px-3 py-1">
                Donated {(donor.donation_type === 'money' || donor.donation_type === 'monetary') ? 'Monetary' : donor.donation_type.charAt(0).toUpperCase() + donor.donation_type.slice(1)}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="mt-6 space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Phone Number</p>
                  <p className="font-medium">{donor.phone_number}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Email Address</p>
                  <p className="font-medium">{donor.email || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Address</p>
                  <p className="font-medium">{donor.address || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Briefcase className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Profession</p>
                  <p className="font-medium">{donor.profession || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Registration Date</p>
                  <p className="font-medium">{format(new Date(donor.created_at), 'PPP')}</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Gift className="h-5 w-5 mr-2 text-primary" />
                Donation Details
              </h3>
              
              <div className="bg-muted p-4 rounded-lg">
                {(donor.donation_type !== 'money' && donor.donation_type !== 'monetary') ? (
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Quantity:</span>
                      <span className="font-semibold">{donor.clothes_quantity} items</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Description:</span>
                      <span className="font-medium text-right max-w-[60%]">{donor.clothes_description}</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Amount Donated:</span>
                    <span className="text-2xl font-bold text-green-600">₹{donor.money_amount}</span>
                  </div>
                )}
              </div>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
