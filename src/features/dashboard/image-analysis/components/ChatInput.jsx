import React, { useRef, useState } from "react";
import { uploadImage } from "@/services/storage";
import {
    Plus,
    Send,
    Image as ImageIcon,
    X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const ChatInput = ({
    question,
    onQuestionChange,
    onAnalyze,
    loading,
    image,
    onImageUpload,
    onRemoveImage,
}) => {
    const fileInputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    const triggerBrowse = () => {
        fileInputRef.current?.click();
    };

    const processFile = async (file) => {
        try {
            const uploaded = await uploadImage(file);

            onImageUpload({
                file,
                imageUrl: uploaded.publicUrl,
                storagePath: uploaded.path,
            });

            toast.success("Image uploaded successfully!");
        } catch (err) {
            console.error(err);
            toast.error("Image upload failed.");
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];

        if (file) {
            processFile(file);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();

        setIsDragging(false);

        const file = e.dataTransfer.files?.[0];

        if (file && file.type.startsWith("image/")) {
            processFile(file);
        }
    };

    return (
        <div
            className={`border rounded-xl p-4 shadow-sm transition-all
      ${isDragging
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            {/* Hidden File Input */}

            <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
            />

            {/* Attached Image */}

            {image && (
                <div className="flex items-center justify-between rounded-lg border px-3 py-2 mb-4 bg-muted">

                    <div className="flex items-center gap-2">

                        <ImageIcon className="w-4 h-4 text-primary" />

                        <span className="text-sm font-medium truncate">
                            {image.file?.name}
                        </span>

                    </div>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onRemoveImage}
                    >
                        <X className="w-4 h-4" />
                    </Button>

                </div>
            )}

            {/* Prompt */}

            <Textarea
                placeholder="Ask anything...
(Attach an image if needed)"
                value={question}
                onChange={(e) => onQuestionChange(e.target.value)}
                disabled={loading}
                className="resize-none border-0 shadow-none focus-visible:ring-0 min-h-[120px]"
            />

            {/* Bottom Controls */}

            <div className="flex justify-between items-center mt-4">

                <Button
                    variant="ghost"
                    size="icon"
                    onClick={triggerBrowse}
                >
                    <Plus className="w-5 h-5" />
                </Button>

                <Button
                    onClick={onAnalyze}
                    disabled={loading}
                >
                    <Send className="w-4 h-4 mr-2" />

                    {loading ? "Analyzing..." : "Send"}

                </Button>

            </div>
        </div>
    );
};

export default ChatInput;