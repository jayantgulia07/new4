import React from "react";

interface GenerateModalProps {
  open: boolean;
  onClose: () => void;
}

export default function GenerateModal({ open, onClose }: GenerateModalProps) {
  if (!open) return null;

  const handleCopy = () => {
    const text = `6. Analytical Insights

A. Sales
- No direct sales experience but exposure to production management and cross-functional teams indicates potential for understanding sales operations.
- Project work on startup funding suggests familiarity with market dynamics and investment flows.`;
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const handleDownloadWord = () => {
 
    const content = `Generated Text\n\n6. Analytical Insights\n\nA. Sales\n\n- No direct sales experience but exposure to production management and cross-functional teams indicates potential for understanding sales operations.\n- Project work on startup funding suggests familiarity with market dynamics and investment flows.`;
    const blob = new Blob([content], { type: "application/msword" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "GeneratedText.doc";
    link.click();

    URL.revokeObjectURL(url);       //clean karega
  };

  return (
    <div className="fixed inset-0 bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-[600px] shadow-lg">
        {/* Header */}
        <div className="  flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Generated Text</h2>
          <div className="flex justify-end mt-6 space-x-3">



          <button
            onClick={handleCopy}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
          >
            Copy
          </button>
          <button
            onClick={handleDownloadWord}
            className="px-4 py-2 rounded bg-yellow-400 hover:bg-yellow-500"
          >
            Word
          </button>
        </div>


          
        </div>

        {/* Generated Content */}
        <h3 className="text-xl font-bold text-blue-600">
          6. Analytical Insights
        </h3>
        <h4 className="mt-2 text-lg font-semibold">A. Sales</h4>
        <ul className="mt-2 list-disc pl-6 space-y-2">
          <li>
            No direct sales experience but exposure to production
            management and cross-functional teams indicates potential for
            understanding sales operations.
          </li>
          <li>
            Project work on startup funding suggests familiarity with
            market dynamics and investment flows.
          </li>
        </ul>

        {/* Footer buttons */}
        <div className="flex justify-end mt-6 space-x-3">
             <button onClick={onClose} className="text-gray-600 hover:text-black">
            Close
          </button>
          
        </div>
      </div>
    </div>
  );
}
