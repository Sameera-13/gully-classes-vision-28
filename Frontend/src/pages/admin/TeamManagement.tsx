
import { useState, useEffect } from "react";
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
import { ImagePlus, Loader2, X, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { teamService, TeamMember } from "@/services/teamService";

export default function TeamManagement() {
    const [loading, setLoading] = useState(false);
    const [members, setMembers] = useState<TeamMember[]>([]);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        name: "",
        role: "",
        category: "volunteer",
        region: "mumbai",
        bio: "",
        linkedin: "",
        instagram: "",
        twitter: "",
        facebook: ""
    });

    useEffect(() => {
        loadMembers();
    }, []);

    const loadMembers = async () => {
        try {
            const data = await teamService.getAllMembers();
            setMembers(data || []);
        } catch (error) {
            console.error("Error loading members:", error);
            toast.error("Failed to load team members");
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setImageFile(null);
        setImagePreview(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let imageUrl = "";

            if (imageFile) {
                // In a real app with Supabase Storage, you would upload here
                imageUrl = await teamService.uploadImage(imageFile);
            }

            const newMember: TeamMember = {
                name: formData.name,
                role: formData.role,
                category: formData.category as any,
                region: formData.region as any,
                bio: formData.bio,
                image_url: imageUrl,
                photo_url: imageUrl,
                social_linkedin: formData.linkedin,
                social_instagram: formData.instagram,
                social_twitter: formData.twitter,
                social_facebook: formData.facebook,
            };

            await teamService.addMember(newMember);

            toast.success("Team member added successfully!");
            loadMembers();

            // Reset form
            setFormData({
                name: "",
                role: "",
                category: "volunteer",
                region: "mumbai",
                bio: "",
                linkedin: "",
                instagram: "",
                twitter: "",
                facebook: ""
            });
            handleRemoveImage();

        } catch (error: any) {
            console.error("Error adding member:", error);
            toast.error(error.message || "Failed to add team member");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this member?")) return;

        try {
            await teamService.deleteMember(id);
            toast.success("Member removed");
            loadMembers();
        } catch (error) {
            console.error("Error deleting member:", error);
            toast.error("Failed to delete member");
        }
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
                                <Input
                                    id="name"
                                    placeholder="e.g. Rahul Sharma"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="role">Role / Clean Title</Label>
                                    <Input
                                        id="role"
                                        placeholder="e.g. Senior Volunteer"
                                        required
                                        value={formData.role}
                                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="category">Category</Label>
                                    <Select
                                        value={formData.category}
                                        onValueChange={(val) => setFormData({ ...formData, category: val })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="director">Director</SelectItem>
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
                                <Select
                                    value={formData.region}
                                    onValueChange={(val) => setFormData({ ...formData, region: val })}
                                >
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
                                    value={formData.bio}
                                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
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
                                    <Input
                                        placeholder="LinkedIn URL"
                                        value={formData.linkedin}
                                        onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                                    />
                                    <Input
                                        placeholder="Instagram URL"
                                        value={formData.instagram}
                                        onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                                    />
                                </div>
                            </div>

                            <Button type="submit" className="w-full btn-primary" disabled={loading}>
                                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Add Team Member
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* List Section */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Existing Members ({members.length})</CardTitle>
                            <CardDescription>Manage your current team roster.</CardDescription>
                        </CardHeader>
                        <CardContent className="max-h-[800px] overflow-y-auto space-y-4">
                            {members.length === 0 ? (
                                <div className="text-sm text-muted-foreground text-center py-12 border rounded-lg border-dashed">
                                    No members found. Add one to see it here.
                                </div>
                            ) : (
                                members.map((member) => (
                                    <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                                                {member.image_url ? (
                                                    <img src={member.image_url} alt={member.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Img</div>
                                                )}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-900">{member.name}</h4>
                                                <p className="text-xs text-gray-500">{member.role} • <span className="capitalize">{member.category}</span></p>
                                            </div>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                            onClick={() => member.id && handleDelete(member.id)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
