import { useState } from "react";
import { Check } from "lucide-react";

export interface DisabilityDetailsData {
  hasDisability: boolean;
  disabilityType: string;
  disabilityPercentage: string;
  certificateNumber: string;
  assistiveDevices: string[];
}

interface DisabilityDetailsProps {
  onComplete: (data: DisabilityDetailsData) => void;
}

export function DisabilityDetails({
  onComplete,
}: DisabilityDetailsProps) {
  const [formData, setFormData] =
    useState<DisabilityDetailsData>({
      hasDisability: false,
      disabilityType: "",
      disabilityPercentage: "",
      certificateNumber: "",
      assistiveDevices: [],
    });

  const handleToggleDevice = (device: string) => {
    setFormData((prev) => ({
      ...prev,
      assistiveDevices: prev.assistiveDevices.includes(device)
        ? prev.assistiveDevices.filter((d) => d !== device)
        : [...prev.assistiveDevices, device],
    }));
  };

  const handleContinue = () => {
    onComplete(formData);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center ">
      <div className="w-full max-w-md bg-[#FAF7FF] border-2 border-[#A78BFA] rounded-3xl overflow-hidden flex flex-col min-h-[600px]">
        <div className="flex-1 p-6 overflow-y-auto pb-96">
          {/* Progress indicator */}
          <div className="flex gap-2 mb-8">
            <div className="flex-1 h-1 bg-[#7C3AED] rounded"></div>
            <div className="flex-1 h-1 bg-[#7C3AED] rounded"></div>
            <div className="flex-1 h-1 bg-[#7C3AED] rounded"></div>
            <div className="flex-1 h-1 bg-[#7C3AED] rounded"></div>
          </div>

          <h1 className="text-[#111111] mb-2">
            Disability Information
          </h1>
          <p className="text-[#6B7280] mb-6">
            (Optional) This helps us provide better services
          </p>

          <div className="space-y-6">
            {/* Has Disability Toggle */}
            <div className="bg-white border-2 border-[#FBCFE8] rounded-xl p-4">
              <div className="flex items-center justify-between">
                <span className="text-[#111111]">
                  I have a disability
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      hasDisability: !prev.hasDisability,
                    }))
                  }
                  className={`w-12 h-6 rounded-full border-2 transition-colors relative ${
                    formData.hasDisability
                      ? "bg-[#7C3AED] border-[#7C3AED]"
                      : "bg-[#E5E7EB] border-[#E5E7EB]"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${
                      formData.hasDisability
                        ? "right-1"
                        : "left-1"
                    }`}
                  />
                </button>
              </div>
            </div>

            {formData.hasDisability && (
              <div className="space-y-4 animate-in fade-in duration-300">
                {/* Disability Type */}
                <div>
                  <label className="block text-[#6B7280] mb-2">
                    Type of Disability
                  </label>
                  <select
                    value={formData.disabilityType}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        disabilityType: e.target.value,
                      }))
                    }
                    className="w-full bg-white border-2 border-[#FBCFE8] rounded-xl px-4 py-3 text-[#111111] outline-none focus:border-[#F472B6] transition-colors"
                  >
                    <option value="">
                      Select disability type
                    </option>
                    <option value="visual">
                      Visual Impairment
                    </option>
                    <option value="hearing">
                      Hearing Impairment
                    </option>
                    <option value="mobility">
                      Mobility Impairment
                    </option>
                    <option value="cognitive">
                      Cognitive Impairment
                    </option>
                    <option value="speech">
                      Speech Impairment
                    </option>
                    <option value="multiple">
                      Multiple Disabilities
                    </option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Disability Percentage */}
                <div>
                  <label className="block text-[#6B7280] mb-2">
                    Disability Percentage (if known)
                  </label>
                  <input
                    type="text"
                    value={formData.disabilityPercentage}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        disabilityPercentage: e.target.value,
                      }))
                    }
                    placeholder="Enter percentage"
                    className="w-full bg-white border-2 border-[#FBCFE8] rounded-xl px-4 py-3 text-[#111111] placeholder:text-[#9CA3AF] outline-none focus:border-[#F472B6] transition-colors"
                  />
                </div>

                {/* Certificate Number */}
                <div>
                  <label className="block text-[#6B7280] mb-2">
                    Disability Certificate Number (if available)
                  </label>
                  <input
                    type="text"
                    value={formData.certificateNumber}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        certificateNumber: e.target.value,
                      }))
                    }
                    placeholder="Enter certificate number"
                    className="w-full bg-white border-2 border-[#FBCFE8] rounded-xl px-4 py-3 text-[#111111] placeholder:text-[#9CA3AF] outline-none focus:border-[#F472B6] transition-colors"
                  />
                </div>

                {/* Assistive Devices */}
                <div>
                  <label className="block text-[#6B7280] mb-3">
                    Assistive Devices Used (if any)
                  </label>
                  <div className="space-y-2">
                    {[
                      "Wheelchair",
                      "Hearing Aid",
                      "Cane",
                      "Prosthetics",
                      "Screen Reader",
                      "Other",
                    ].map((device) => (
                      <button
                        key={device}
                        onClick={() =>
                          handleToggleDevice(device)
                        }
                        className={`w-full bg-white border-2 rounded-xl p-3 text-left transition-all ${
                          formData.assistiveDevices.includes(
                            device,
                          )
                            ? "border-[#7C3AED] bg-[#F3E8FF]"
                            : "border-[#FBCFE8] hover:border-[#F472B6]"
                        }`}
                      >
                        <span className="text-[#111111]">
                          {device}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Info box */}
            <div className="bg-[#F3E8FF] border-2 border-[#E9D5FF] rounded-xl p-4">
              <p className="text-[#6B7280]">
                This information is kept confidential and is
                used only to personalize your experience and
                suggest relevant schemes.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <button
            onClick={handleContinue}
            className="w-full bg-[#7C3AED] text-white py-4 rounded-xl border-2 border-[#7C3AED] hover:bg-[#6D28D9] transition-colors"
          >
            Complete Setup
          </button>
        </div>
      </div>
    </div>
  );
}