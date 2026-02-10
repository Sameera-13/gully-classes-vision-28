import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ImagePlus, Loader2, X } from "lucide-react";
import { toast } from "sonner";

export default function TeamManagement() {
    const [loading, setLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setImagePreview(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            toast.success("Team member added successfully! (Simulated)");
            setLoading(false);
            // Reset form or redirect
        }, 1500);
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">Team Management</h2>
                <p className="text-muted-foreground">Add new members to your team and manage existing profiles.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Form Section */}
                <Card>
                    <CardHeader>
                        <CardTitle>Add New Team Member</CardTitle>
                        <CardDescription>Fill in the details to display on the Team page.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" placeholder="e.g. Rahul Sharma" required />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="role">Role / Clean Title</Label>
                                    <Input id="role" placeholder="e.g. Senior Volunteer" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="category">Category</Label>
                                    <Select>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="core">Core Team</SelectItem>
                                            <SelectItem value="advisory">Advisory Board</SelectItem>
                                            <SelectItem value="volunteer">Volunteer</SelectItem>
                                            <SelectItem value="young">Young Team</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="region">Region / Team</Label>
                                <Select defaultValue="mumbai">
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Region" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="mumbai">Mumbai Team</SelectItem>
                                        <SelectItem value="rajasthan">Rajasthan Team</SelectItem>
                                        <SelectItem value="young">Young Team</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="bio">Short Bio</Label>
                                <Textarea
                                    id="bio"
                                    placeholder="Brief description about the member..."
                                    className="resize-none"
                                    rows={3}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Profile Image</Label>
                                <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer relative">
                                    {imagePreview ? (
                                        <div className="relative w-full h-48">
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                className="w-full h-full object-contain rounded-md"
                                            />
                                            <button
                                                type="button"
                                                onClick={handleRemoveImage}
                                                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ) : (
                                        <label htmlFor="image-upload" className="cursor-pointer w-full h-full flex flex-col items-center justify-center">
                                            <ImagePlus className="w-8 h-8 text-gray-400 mb-2" />
                                            <span className="text-sm text-gray-500">Click to upload image</span>
                                            <span className="text-xs text-gray-400 mt-1">PNG, JPG up to 2MB</span>
                                            <Input
                                                id="image-upload"
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={handleImageChange}
                                            />
                                        </label>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Social Links (Optional)</Label>
                                <div className="grid gap-2">
                                    <Input placeholder="LinkedIn URL" />
                                    <Input placeholder="Instagram URL" />
                                </div>
                            </div>

                            <Button type="submit" className="w-full btn-primary" disabled={loading}>
                                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Add Team Member
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Preview / List Section (Simulated) */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Members</CardTitle>
                            <CardDescription>Recently added team members.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-sm text-muted-foreground text-center py-12 border rounded-lg border-dashed">
                                No new members added yet.
                                <br />
                                (Database connection required)
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
