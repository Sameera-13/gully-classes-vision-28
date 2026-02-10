import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function InternshipApplications() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">Internship Applications</h2>
                <p className="text-muted-foreground">Manage and review incoming applications.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Applications List</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-sm text-muted-foreground text-center py-12 border rounded-lg border-dashed">
                        No applications to display yet.
                        <br />
                        (Connect Supabase to fetch real data)
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
