import { useState, useRef, useEffect } from "react";
import { X } from "lucide-react";

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
}

interface FileItem {
  name: string;
  size: string;
  date: string;
  uploaded: boolean;
  selected: boolean;
  file?: File;
  base64?: string;//to save raw data of file
}

export default function UploadModal({ open, onClose }: UploadModalProps) {
  // Load files from memory 
  const loadFilesFromStorage = (): FileItem[] => {
    
    return [
      { name: "Annual Report 2023.pdf", size: "200 KB", date: "12 Jun 2025", uploaded: true, selected: true },
      { name: "Annual Report 2024.docx", size: "150 KB", date: "12 Jun 2025", uploaded: true, selected: false },
    ];
  };

  const [files, setFiles] = useState<FileItem[]>(loadFilesFromStorage);
  const [searchTerm, setSearchTerm] = useState("");
  const [uploadingFiles, setUploadingFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Convert File object to base64 string(taki readable ban sake)
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  // Format file size(checks ki koi dublicate toh nahi hai and puts in upload list)
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Handle file selection
  const handleFileSelect = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return;

    const newUploadingFiles: File[] = [];
    
    Array.from(selectedFiles).forEach((file) => {
      const fileExists = files.some(existingFile => existingFile.name === file.name);
      if (!fileExists) {
        newUploadingFiles.push(file);
      }
    });

    if (newUploadingFiles.length === 0) {
      alert("All selected files already exist!");
      return;
    }

    setUploadingFiles(prev => [...prev, ...newUploadingFiles]);
    
    newUploadingFiles.forEach((file) => {
      simulateUpload(file);
    });
  };

  //aase hi hai (dumy update process)
  const simulateUpload = async (file: File) => {
    const fileName = file.name;
    let progress = 0;
    
    setUploadProgress(prev => ({
      ...prev,
      [fileName]: 0
    }));

    let base64Data = '';
    try {
      base64Data = await fileToBase64(file);
    } catch (error) {
      console.error('Error converting file to base64:', error);
    }
    
    const interval = setInterval(() => {
      progress += Math.random() * 20 + 5;
      
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        const newFile: FileItem = {
          name: fileName,
          size: formatFileSize(file.size),
          date: new Date().toLocaleDateString('en-GB', { 
            day: '2-digit', 
            month: 'short', 
            year: 'numeric' 
          }),
          uploaded: true,
          selected: true,
          file: file,
          base64: base64Data
        };
        
        setTimeout(() => {
          setFiles(prevFiles => [...prevFiles, newFile]);
          setUploadingFiles(prev => prev.filter(f => f.name !== fileName));
          setUploadProgress(prev => {
            const newProgress = { ...prev };
            delete newProgress[fileName];
            return newProgress;
          });
        }, 500);
      }
      
      setUploadProgress(prev => ({
        ...prev,
        [fileName]: Math.min(progress, 100)
      }));
    }, 300);
  };

  // Handle click upload
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  // Handle drag and drop
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const droppedFiles = e.dataTransfer.files;
    handleFileSelect(droppedFiles);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleFileSelectFromTable = (index: number) => {
    const updatedFiles = [...files];
    updatedFiles[index].selected = !updatedFiles[index].selected;
    setFiles(updatedFiles);
  };

  const handleFileDelete = (index: number) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
  };

  // Handle Add button click  Show success popup
  const handleAddClick = () => {
    const selectedCount = files.filter(f => f.selected).length;
    if (selectedCount === 0) return;
    
    // Show success popup
    setShowSuccessPopup(true);
    
    // Hide popup after 2 seconds
    setTimeout(() => {
      setShowSuccessPopup(false);
    }, 2000);
    
    // Optionally close the modal after a short delay
    setTimeout(() => {
      onClose();
    }, 2500);
  };

  const filteredFiles = files.filter(file => 
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedCount = files.filter(f => f.selected).length;

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
        <div className="bg-white rounded-md shadow-lg w-[650px] max-h-[90vh] overflow-y-auto p-6 relative">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".doc,.docx,.txt,.pdf,.ppt,.pptx,.xls,.xlsx,.csv,.png,.jpg,.jpeg,.webp,.gif"
            onChange={(e) => handleFileSelect(e.target.files)}
            className="hidden"
          />

          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Upload Files</h2>
            <X 
              className="w-5 h-5 cursor-pointer hover:bg-gray-100 p-1 rounded" 
              onClick={onClose} 
            />
          </div>

          {/* Upload Box */}
          <div 
            className="border-2 border-dashed border-gray-300 rounded-md p-8 flex flex-col items-center justify-center text-center text-gray-500 hover:border-blue-400 hover:bg-blue-50/50 transition-all duration-200 cursor-pointer group"
            onClick={handleUploadClick}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
          >
            <div className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center mb-3 group-hover:border-blue-400 transition-colors">
              <span className="text-xl">⬆️</span>
            </div>
            <p className="mb-2">
              <span className="font-medium cursor-pointer text-blue-600 hover:text-blue-800 underline">
                Click to upload
              </span> 
              <span> or drag and drop</span>
            </p>
            <p className="text-xs text-gray-400 max-w-md">
              Only .doc, .docx, .txt, .pdf, .ppt, .pptx, .xls, .xlsx, .csv, .png, .jpg, .jpeg, .webp, .gif files accepted (max. 800x400px)
            </p>
          </div>

          {/* Currently Uploading Files */}
          {uploadingFiles.map((file) => (
            <div key={file.name} className="mt-4 border rounded-md overflow-hidden bg-blue-50 border-blue-200">
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 flex items-center justify-center rounded-lg">
                    <span className="text-lg">📄</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-900">{file.name}</p>
                    <p className="text-xs text-blue-600">{formatFileSize(file.size)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-blue-700 font-semibold text-sm">
                    {Math.round(uploadProgress[file.name] || 0)}%
                  </span>
                  <div className="w-8 h-8 rounded-full border-2 border-blue-600 flex items-center justify-center animate-spin">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="h-2 bg-blue-100">
                <div 
                  className="h-2 bg-blue-500 transition-all duration-300 ease-out"
                  style={{ width: `${uploadProgress[file.name] || 0}%` }}
                ></div>
              </div>
            </div>
          ))}

          {/* Recently Uploaded File Preview */}
          {files.length > 2 && uploadingFiles.length === 0 && (
            <div className="mt-4 border rounded-md p-4 flex items-center justify-between bg-green-50 border-green-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 flex items-center justify-center rounded-lg">
                  <span className="text-lg">📄</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-green-900">{files[files.length - 1]?.name}</p>
                  <p className="text-xs text-green-600">{files[files.length - 1]?.size}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-green-700 font-semibold text-sm">100% completed</span>
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">✓</span>
                </div>
              </div>
            </div>
          )}

          {/* Existing Files Section */}
          <div className="mt-6">
            <h3 className="mb-3 font-semibold text-gray-800">Select Existing Files</h3>
            
            {/* Search Input */}
            <div className="relative mb-4">
              <input 
                type="text" 
                placeholder="Search files..." 
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm w-full pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="absolute right-3 top-2.5">
                <span className="text-gray-400">🔍</span>
              </div>
            </div>

            {/* Files Table */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="text-left bg-gray-50 border-b border-gray-200">
                    <th className="p-4 w-12 text-center">
                      <span className="text-xs text-gray-600">Select</span>
                    </th>
                    <th className="p-4 font-semibold text-gray-700">File Name</th>
                    <th className="p-4 font-semibold text-gray-700">Uploaded On</th>
                    <th className="p-4 font-semibold text-gray-700 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFiles.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-gray-500">
                        <div className="flex flex-col items-center gap-2">
                          <span className="text-2xl">📁</span>
                          <p>No files found</p>
                          {searchTerm && (
                            <button 
                              onClick={() => setSearchTerm("")}
                              className="text-blue-600 hover:text-blue-800 text-sm underline"
                            >
                              Clear search
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredFiles.map((file, idx) => (
                      <tr key={`${file.name}-${idx}`} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="p-4 text-center">
                          <input 
                            type="checkbox" 
                            checked={file.selected} 
                            onChange={() => handleFileSelectFromTable(idx)}
                            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                          />
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">📄</span>
                            <div>
                              <p className="text-sm font-medium text-gray-900">{file.name}</p>
                              <p className="text-xs text-gray-500">{file.size}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-sm text-gray-600">{file.date}</td>
                        <td className="p-4 text-center">
                          <button 
                            onClick={() => handleFileDelete(idx)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors group"
                            title="Delete file"
                          >
                            <span className="group-hover:scale-110 transition-transform inline-block">🗑️</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-600">
              {selectedCount > 0 && (
                <span>{selectedCount} file{selectedCount !== 1 ? 's' : ''} selected</span>
              )}
            </div>
            <div className="flex gap-3">
              <button 
                onClick={onClose}
                className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddClick}
                className="bg-red-600 text-white px-8 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={selectedCount === 0}
              >
                Add {selectedCount > 0 && `(${selectedCount})`}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Success Popup */}
      {showSuccessPopup && (
        <div className=" fixed top-6 right-6   flex items-center justify-center z-[60]">
          <div className="bg-white rounded-lg shadow-xl p-6 mx-4 border-2 border-green-200 animate-pulse">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">✓</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-green-800">Success!</h3>
                <p className="text-sm text-green-600">Files successfully added</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}