
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Calendar, Image as ImageIcon, TrendingUp, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { format } from "date-fns";

import { ManualDonorModal } from "@/components/admin/ManualDonorModal";

export default function Dashboard() {
    const [stats, setStats] = useState({
        volunteers: 0,
        activeEvents: 0,
        galleryItems: 0,
        totalEvents: 0,
        donations: 0
    });
    const [recentVolunteers, setRecentVolunteers] = useState<any[]>([]);
    const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            // 1. Fetch Counts
            const { count: volunteersCount } = await supabase
                .from('volunteers')
                .select('*', { count: 'exact', head: true });

            const { count: galleryCount } = await supabase
                .from('gallery_items')
                .select('*', { count: 'exact', head: true });

            const { count: totalEventsCount } = await supabase
                .from('events')
                .select('*', { count: 'exact', head: true });

            const { count: activeEventsCount } = await supabase
                .from('events')
                .select('*', { count: 'exact', head: true })
                .eq('status', 'upcoming');

            const { count: donationsCount } = await supabase
                .from('donations')
                .select('*', { count: 'exact', head: true })
                .eq('status', 'success');

            // 2. Fetch Recent Volunteers (Limit 5)
            const { data: recentVols } = await supabase
                .from('volunteers')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(5);

            // 3. Fetch Upcoming Events (Limit 3)
            const { data: upEvents } = await supabase
                .from('events')
                .select('*')
                .eq('status', 'upcoming')
                .order('date', { ascending: true })
                .limit(3);

            setStats({
                volunteers: volunteersCount || 0,
                activeEvents: activeEventsCount || 0,
                galleryItems: galleryCount || 0,
                totalEvents: totalEventsCount || 0,
                donations: donationsCount || 0
            });
            setRecentVolunteers(recentVols || []);
            setUpcomingEvents(upEvents || []);

        } catch (error) {
            console.error("Error fetching dashboard data:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-display tracking-tight text-gray-900">Dashboard</h1>
                    <p className="text-muted-foreground mt-2">
                        Welcome back! Here's an overview of your organization.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <ManualDonorModal onSuccess={fetchDashboardData} />
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-none shadow-md hover:shadow-lg transition-shadow bg-white">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Volunteers
                        </CardTitle>
                        <div className="h-10 w-10 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center">
                            <Users className="h-5 w-5" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-gray-900">{stats.volunteers}</div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-md hover:shadow-lg transition-shadow bg-white">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Active Events
                        </CardTitle>
                        <div className="h-10 w-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                            <Calendar className="h-5 w-5" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-gray-900">{stats.activeEvents}</div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-md hover:shadow-lg transition-shadow bg-white">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Gallery Items
                        </CardTitle>
                        <div className="h-10 w-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                            <ImageIcon className="h-5 w-5" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-gray-900">{stats.galleryItems}</div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-md hover:shadow-lg transition-shadow bg-white">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Donations
                        </CardTitle>
                        <div className="h-10 w-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                            <TrendingUp className="h-5 w-5" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-gray-900">
                            {stats.donations}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Content Sections */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">

                {/* Recent Volunteers */}
                <Card className="col-span-4 border-none shadow-md bg-white">
                    <CardHeader>
                        <CardTitle className="font-display">Recent Volunteers</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentVolunteers.length === 0 ? (
                                <p className="text-muted-foreground text-sm italic py-4 text-center">No volunteers yet.</p>
                            ) : (
                                recentVolunteers.map((volunteer) => (
                                    <div key={volunteer.id} className="flex items-center justify-between bg-gray-50/50 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                                        <div className="flex items-center space-x-4">
                                            <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center text-gray-500 font-bold shrink-0">
                                                {(volunteer.first_name?.charAt(0) || "?").toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium leading-none text-gray-900">{volunteer.first_name} {volunteer.last_name}</p>
                                                <p className="text-xs text-muted-foreground mt-1">{volunteer.interest}</p>
                                            </div>
                                        </div>
                                        <div className={`px-2 py-1 rounded-full text-xs font-semibold ${volunteer.status === 'approved' ? 'bg-green-100 text-green-700' :
                                            volunteer.status === 'rejected' ? 'bg-red-100 text-red-700' :
                                                'bg-yellow-100 text-yellow-700'
                                            }`}>
                                            {volunteer.status}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Upcoming Events */}
                <Card className="col-span-3 border-none shadow-md bg-white">
                    <CardHeader>
                        <CardTitle className="font-display">Upcoming Events</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {upcomingEvents.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <div className="h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center mb-3 text-gray-400">
                                        <Calendar className="h-6 w-6" />
                                    </div>
                                    <p className="text-muted-foreground text-sm">No upcoming events</p>
                                </div>
                            ) : (
                                upcomingEvents.map((event) => (
                                    <div key={event.id} className="flex items-start space-x-4 bg-gray-50/50 p-3 rounded-lg hover:bg-gray-100">
                                        <div className="bg-white border rounded-lg p-2 text-center min-w-[3.5rem] shadow-sm">
                                            <div className="text-xs font-bold text-red-500 uppercase">
                                                {event.date ? format(new Date(event.date), 'MMM') : 'NDA'}
                                            </div>
                                            <div className="text-lg font-bold text-gray-900">
                                                {event.date ? format(new Date(event.date), 'dd') : '--'}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-900">{event.title}</h4>
                                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                                {event.location}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
