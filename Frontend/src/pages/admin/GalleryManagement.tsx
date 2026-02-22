
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Trash2, Image as ImageIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { contentService, GalleryItem } from "@/services/contentService";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const categories = ["Community", "Education", "Women Empowerment", "Animal", "Events", "Awareness"];

export default function GalleryManagement() {
    const [items, setItems] = useState<GalleryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [caption, setCaption] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Community");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    useEffect(() => {
        loadGallery();
    }, []);

    const loadGallery = async () => {
        try {
            const data = await contentService.getGalleryItems();
            setItems(data || []);
        } catch (error) {
            console.error("Error loading gallery:", error);
            toast.error("Failed to load gallery");
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedFile) {
            toast.error("Please select an image");
            return;
        }

        setUploading(true);
        try {
            const imageUrl = await contentService.uploadImage(selectedFile);

            await contentService.addGalleryItem({
                image_url: imageUrl,
                caption: caption,
                description: description,
                category: category // Use selected category
            });

            toast.success("Image uploaded successfully");
            setCaption("");
            setDescription("");
            setCategory("Community");
            setSelectedFile(null);
            loadGallery();
        } catch (error) {
            console.error("Error uploading image:", error);
            toast.error("Failed to upload image. Please ensure you have run the SQL script to add the description column.");
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this image?")) return;
        try {
            await contentService.deleteGalleryItem(id);
            toast.success("Image deleted");
            loadGallery();
        } catch (error) {
            console.error("Error deleting image:", error);
            toast.error("Failed to delete image");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-display tracking-tight text-gray-900">Gallery Management</h1>
                    <p className="text-muted-foreground mt-2">Manage your photo gallery.</p>
                </div>

                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="btn-primary">
                            <Plus className="w-4 h-4 mr-2" /> Upload Image
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle className="font-display">Upload New Image</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleUpload} className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="image">Select Image</Label>
                                <Input
                                    id="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    required
                                    className="cursor-pointer"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <Select value={category} onValueChange={setCategory}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((cat) => (
                                            <SelectItem key={cat} value={cat}>
                                                {cat}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="caption">Heading Text (Title)</Label>
                                <Input
                                    id="caption"
                                    value={caption}
                                    onChange={(e) => setCaption(e.target.value)}
                                    placeholder="e.g., Mehndi Classes"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Subtext (Description)</Label>
                                <Input
                                    id="description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Enter a brief description..."
                                />
                            </div>

                            <Button type="submit" className="w-full h-11" disabled={uploading}>
                                {uploading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                                {uploading ? "Uploading..." : "Upload Image"}
                            </Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Gallery Grid */}
            {loading ? (
                <div className="flex items-center justify-center p-12">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
            ) : items.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-dashed border-gray-200">
                    <ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No images found</h3>
                    <p className="text-muted-foreground mt-1">Upload your first image to the gallery.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {items.map((item) => (
                        <div key={item.id} className="relative group aspect-square bg-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all">
                            <img
                                src={item.image_url}
                                alt={item.caption || "Gallery Image"}
                                className="w-full h-full object-cover transition-transform group-hover:scale-105"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                                <span className="text-xs font-bold text-white bg-black/50 px-2 py-1 rounded inline-block w-fit mb-1">{item.category}</span>
                                <p className="text-white text-sm font-medium truncate mb-1">{item.caption}</p>
                                {item.description && (
                                    <p className="text-white/80 text-[10px] truncate mb-2">{item.description}</p>
                                )}
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    className="w-full"
                                    onClick={() => handleDelete(item.id)}
                                >
                                    <Trash2 className="w-4 h-4 mr-2" /> Delete
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
