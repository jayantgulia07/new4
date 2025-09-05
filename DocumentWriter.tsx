import React, { useState } from "react";
import UploadModal from "./UploadModal";
import ConfigurationModal from "./ConfigurationModal";
import GenerateModal from "./GenerateModal";

export default function DocumentWriter() {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);

  return (
    <div className="p-6">
      {/* Page Title */}
      <h1 className="text-3xl ml-15 mt-15 font-semibold mb-6">
        Document Writer
      </h1>

      <div className="flex flex-col items-start gap-4">
        {/* Instruction Box */}
        <div className="text-1.8xl ml-15 bg-zinc-100 p-8 rounded-lg inline-block">
          <p className="font-bold">Steps:</p>
          <p>
            <b>Select Parser:</b> Choose Document Parser.
          </p>
          <p>
            <b>Upload Files:</b> Attach your files you want to add as reference.
          </p>
          <p>
            <b>Adjust Settings:</b> Set the model and persona.
          </p>
          <p>
            <b>Click "Generate":</b> Press the generate button to generate the
            document.
          </p>
          <p>
            <b>Check Document:</b> View the generated document, choose to copy
            or download from visible options.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-110 ml-170">
          <button
            className="border px-6 py-3 rounded-md flex items-center gap-2 hover:bg-gray-200 bg-white"
            onClick={() => setIsUploadOpen(true)}
          >
            Attachment
          </button>
          <button
            className="border px-6 py-3 rounded-md flex items-center gap-2 hover:bg-gray-200 bg-white"
            onClick={() => setIsConfigOpen(true)}
          >
            Configuration
          </button>
          <button
            className="border px-6 py-3 rounded-md flex items-center gap-2 hover:bg-gray-200 bg-white"
            onClick={() => setIsGenerateOpen(true)}
          >
            Generate
          </button>
        </div>
      </div>

      {/* Modals */}
      <UploadModal open={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
      <ConfigurationModal
        open={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
      />
      <GenerateModal
        open={isGenerateOpen}
        onClose={() => setIsGenerateOpen(false)}
      />
    </div>
  );
}
