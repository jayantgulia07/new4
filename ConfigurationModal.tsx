import React, { useState } from "react";

interface ConfigurationModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ConfigurationModal({ open, onClose }: ConfigurationModalProps) {
  const models: Record<string, string[]> = {
    "GPT-5": ["gpt-5-main", "gpt-5-main-mini", "gpt-5-thinking"],
    "Claude-3": ["claude-3-opus", "claude-3-sonnet", "claude-3-haiku"],
    Gemini: ["gemini-1.5-pro", "gemini-1.5-flash", "gemini-1.0-ultra"],
    LLaMA: ["llama-3-70b", "llama-3-13b", "llama-2-7b"],
    Mistral: ["mistral-7b", "mixtral-8x7b"],
    Falcon: ["falcon-40b"],
  };

  const [selectedModel, setSelectedModel] = useState<string>("");
  const [selectedSubModel, setSelectedSubModel] = useState<string>("");

 
  const [showSuccess, setShowSuccess] = useState<boolean>(false);

  const handleApply = () => {
    console.log("Model:", selectedModel);
    console.log("Sub Model:", selectedSubModel);

    
    onClose();             //close ho jaega

    setShowSuccess(true);        //success popup aayega

    setTimeout(() => setShowSuccess(false), 3000);  //3sec ke baad close popup
  };

  return (
    <>
      {/* Modal */}
      {open && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white w-[800px] rounded shadow-lg border-red-500 relative">
            {/* Header */}
            <div className=" bg-gray-100 flex justify-between items-center px-6 py-4 ">
              <h2 className="text-lg font-semibold">
                Configuration <span className="font-normal">(Document Writer)</span>
              </h2>
              <button onClick={onClose} className="text-gray-500 hover:text-black">
                ✕
              </button>
            </div>

            {/* Tabs */}
            <div className="px-6 pt-4">
              <div className="flex border-white">
                <button className="px-4 py-2 border-b-2 border-black text-sm font-medium">
                  Configuration
                </button>
                <button className="px-4 py-2 text-sm font-medium text-gray-600">
                  Persona Configuration
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="px-6 py-6">
              <div className="flex gap-8 relative">
                {/* Persona Dropdown */}
                <div className="flex flex-col flex-1">
                  <label className="mb-2 text-sm">Persona</label>
                  <select className="border px-3 py-2 rounded focus:outline-none">
                    <option>Azure</option>
                    <option>AWS</option>
                    <option>GCP (Google Cloud Platform)</option>
                    <option>OpenAI</option>
                    <option>Anthropic</option>
                    <option>IBM Watson</option>
                    <option>Oracle AI</option>
                    <option>HuggingFace</option>
                  </select>
                </div>

                {/* Model Dropdown */}
                <div className="flex flex-col flex-1 relative">
                  <label className="mb-2 text-sm">Model</label>
                  <select
                    className="border px-3 py-2 rounded focus:outline-none"
                    value={selectedModel}
                    onChange={(e) => {
                      setSelectedModel(e.target.value);
                      setSelectedSubModel(""); 
                    }}
                  >
                    <option value="">-- Select Model --</option>
                    {Object.keys(models).map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>

                  {/* Sub Models Popup */}
                  {selectedModel && (
                    <div className="absolute top-0 left-full ml-4 w-56 bg-white border-gray-700 rounded shadow-lg z-40">
                      <div className="p-3 border-b font-medium text-sm flex justify-between items-center">
                        <span>Sub Models</span>
                      </div>
                      <ul className="max-h-48 overflow-y-auto">
                        {models[selectedModel].map((sub) => (
                          <li
                            key={sub}
                            className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${
                              selectedSubModel === sub ? "bg-gray-200 font-semibold" : ""
                            }`}
                            onClick={() => setSelectedSubModel(sub)}
                          >
                            {sub}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Show selected sub model below dropdown */}
                  {selectedSubModel && (
                    <div className="mt-2 text-sm text-gray-600">
                      Selected Sub Model:{" "}
                      <span className="font-medium text-black">{selectedSubModel}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className=" bg-gray-50 flex justify-end gap-4  px-6 py-10">
              <button
                onClick={onClose}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                onClick={handleApply}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/*  Success Popup */}
      {showSuccess && (
        <div className=" fixed top-6 right-6 bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded shadow-lg flex items-center gap-2 z-[9999]">
          <span className="text-xl">✅</span>
          <div>
            <div className="font-semibold">Success!</div>
            <div className="text-sm">Configuration successfully applied</div>
          </div>
        </div>
      )}
    </>
  );
}
