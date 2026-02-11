
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, MessageSquare, Check, MailOpen, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { contentService, Message } from "@/services/contentService";
import { format } from "date-fns";

export default function Messages() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadMessages();
    }, []);

    const loadMessages = async () => {
        try {
            const data = await contentService.getMessages();
            setMessages(data || []);
        } catch (error) {
            console.error("Error loading messages:", error);
            toast.error("Failed to load messages");
        } finally {
            setLoading(false);
        }
    };

    const handleMarkRead = async (id: string) => {
        try {
            await contentService.markMessageRead(id, true);
            setMessages(messages.map(m => m.id === id ? { ...m, read: true } : m));
            toast.success("Message marked as read");
        } catch (error) {
            console.error("Error updating message:", error);
            toast.error("Failed to update message");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this message?")) return;
        try {
            await contentService.deleteMessage(id);
            setMessages(messages.filter(m => m.id !== id));
            toast.success("Message deleted");
        } catch (error) {
            console.error("Error deleting message:", error);
            toast.error("Failed to delete message");
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-display tracking-tight text-gray-900">Messages</h1>
                <p className="text-muted-foreground mt-2">View inquiries from the Contact form.</p>
            </div>

            {loading ? (
                <div className="flex items-center justify-center p-12">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
            ) : messages.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-dashed border-gray-200">
                    <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No messages yet</h3>
                    <p className="text-muted-foreground mt-1">Messages from your contact form will appear here.</p>
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">Status</TableHead>
                                <TableHead>Sender</TableHead>
                                <TableHead>Subject</TableHead>
                                <TableHead className="hidden md:table-cell">Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {messages.map((message) => (
                                <TableRow key={message.id} className={message.read ? "bg-gray-50/50" : "bg-white font-medium"}>
                                    <TableCell>
                                        <div className={`
                                            inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                                            ${message.read
                                                ? "bg-gray-100 text-gray-800"
                                                : "bg-blue-100 text-blue-800 animate-pulse"}
                                        `}>
                                            {message.read ? "Read" : "New"}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="font-semibold">{message.name}</span>
                                            <span className="text-xs text-muted-foreground">{message.email}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="max-w-[300px]">
                                            <p className="truncate font-medium">{message.subject}</p>
                                            <p className="truncate text-muted-foreground text-sm">{message.message}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell text-muted-foreground text-sm">
                                        {format(new Date(message.created_at), "MMM d, yyyy")}
                                    </TableCell>
                                    <TableCell className="text-right space-x-2">
                                        {!message.read && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleMarkRead(message.id)}
                                                title="Mark as Read"
                                                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                            >
                                                <MailOpen className="w-4 h-4" />
                                            </Button>
                                        )}
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => handleDelete(message.id)}
                                            title="Delete"
                                            className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </div>
    );
}
