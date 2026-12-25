import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Upload, FileText, Image, X } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface FileUploadProps {
  onFileUploaded?: (file: any) => void;
  relatedTable?: string;
  relatedId?: number;
  allowedTypes?: "images" | "documents" | "all";
  maxSize?: number; // in MB
}

const FileUpload = ({ 
  onFileUploaded, 
  relatedTable, 
  relatedId, 
  allowedTypes = "all",
  maxSize = 10 
}: FileUploadProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [category, setCategory] = useState<string>("documents");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch("/api/files/upload", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      
      if (!response.ok) {
        const text = await response.text() || response.statusText;
        throw new Error(`${response.status}: ${text}`);
      }
      
      return response.json();
    },
    onSuccess: (data: any) => {
      toast({
        title: "File uploaded successfully",
        description: `File "${data.originalName}" has been uploaded.`,
      });
      
      // Clear selection
      setSelectedFile(null);
      
      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["/api/files"] });
      if (relatedTable && relatedId) {
        queryClient.invalidateQueries({ 
          queryKey: ["/api/files/entity", relatedTable, relatedId] 
        });
      }
      
      // Callback
      onFileUploaded?.(data);
    },
    onError: (error: any) => {
      toast({
        title: "Upload failed",
        description: error.message || "Failed to upload file",
        variant: "destructive",
      });
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size
    if (file.size > maxSize * 1024 * 1024) {
      toast({
        title: "File too large",
        description: `File must be smaller than ${maxSize}MB`,
        variant: "destructive",
      });
      return;
    }

    // Validate file type based on allowedTypes
    const isImage = file.type.startsWith('image/');
    const isDocument = [
      'application/pdf',
      'text/plain', 
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ].includes(file.type);

    let isAllowed = false;
    switch (allowedTypes) {
      case "images":
        isAllowed = isImage;
        break;
      case "documents":
        isAllowed = isDocument;
        break;
      case "all":
        isAllowed = isImage || isDocument;
        break;
    }

    if (!isAllowed) {
      toast({
        title: "File type not allowed",
        description: `Only ${allowedTypes} files are allowed`,
        variant: "destructive",
      });
      return;
    }

    setSelectedFile(file);
  };

  const handleUpload = () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('category', category);
    
    if (relatedTable) {
      formData.append('relatedTable', relatedTable);
    }
    if (relatedId) {
      formData.append('relatedId', relatedId.toString());
    }

    uploadMutation.mutate(formData);
  };

  const clearSelection = () => {
    setSelectedFile(null);
  };

  const getFileIcon = (file: File) => {
    return file.type.startsWith('image/') ? (
      <Image className="w-4 h-4" />
    ) : (
      <FileText className="w-4 h-4" />
    );
  };

  const getFileTypeText = () => {
    switch (allowedTypes) {
      case "images":
        return "Images (JPEG, PNG, GIF, WebP)";
      case "documents":
        return "Documents (PDF, DOC, DOCX, TXT)";
      case "all":
        return "Images and Documents";
      default:
        return "All allowed file types";
    }
  };

  return (
    <div className="space-y-4" data-testid="file-upload-component">
      <div className="space-y-2">
        <Label htmlFor="file-input">Upload File</Label>
        <div className="text-sm text-muted-foreground">
          {getFileTypeText()} • Max size: {maxSize}MB
        </div>
        
        <Input
          id="file-input"
          type="file"
          onChange={handleFileChange}
          accept={
            allowedTypes === "images" 
              ? "image/*" 
              : allowedTypes === "documents" 
                ? ".pdf,.doc,.docx,.txt" 
                : "image/*,.pdf,.doc,.docx,.txt"
          }
          data-testid="file-input"
          className="cursor-pointer"
        />
      </div>

      {selectedFile && (
        <div className="space-y-2">
          <Label>Category</Label>
          <Select value={category} onValueChange={setCategory} data-testid="category-select">
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="volunteers">Volunteer Documents</SelectItem>
              <SelectItem value="certificates">Certificates</SelectItem>
              <SelectItem value="documents">General Documents</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {selectedFile && (
        <div className="flex items-center gap-3 p-3 border rounded-lg bg-muted/50">
          <div className="flex items-center gap-2 flex-1">
            {getFileIcon(selectedFile)}
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium truncate" data-testid="selected-filename">
                {selectedFile.name}
              </div>
              <div className="text-xs text-muted-foreground">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearSelection}
            data-testid="clear-selection-button"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}

      <div className="flex gap-2">
        <Button
          onClick={handleUpload}
          disabled={!selectedFile || uploadMutation.isPending}
          data-testid="upload-button"
          className="flex-1"
        >
          {uploadMutation.isPending ? (
            "Uploading..."
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Upload File
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default FileUpload;