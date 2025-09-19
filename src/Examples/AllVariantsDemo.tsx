import React, { useState } from "react";
import { Button } from "compoui";
import { User, Mail, CheckCircle } from "lucide-react";
import { Alert } from "compoui";
import { Dropdown } from "compoui";
import { DropdownOption } from "compoui";
import { ProgressBar } from "compoui";
import { Spinner } from "compoui";

const AllVariantsDemo = () => {
  const [showAlert, setShowAlert] = useState({ success: false, error: false, warning: false, info: false });
  const [dropdownValue1, setDropdownValue1] = useState("");
  const [dropdownValue2, setDropdownValue2] = useState("");
  const [progressValue, setProgressValue] = useState(65);

  const dropdownOptions: DropdownOption[] = [
    { label: "Option One", value: "1", icon: <User size={16} /> },
    { label: "Option Two", value: "2", icon: <Mail size={16} /> },
    { label: "Option Three", value: "3", icon: <CheckCircle size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8 space-y-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">All Component Variants Demo</h1>

      {/* Alerts Section */}
      <section className="max-w-4xl mx-auto space-y-4">
        <h2 className="text-2xl font-semibold text-gray-700">Alerts</h2>
        <div className="flex flex-wrap gap-4">
          {["success", "error", "warning", "info"].map((type) => (
            <Button
              key={type}
              color={type === "success" ? "green" : type === "error" ? "red" : type === "warning" ? "yellow" : "blue"}
              onClick={() => setShowAlert(prev => ({ ...prev, [type]: true }))}
            >
              Show {type.charAt(0).toUpperCase() + type.slice(1)}
            </Button>
          ))}
        </div>
        <div className="space-y-2 mt-2">
          {showAlert.success && (
            <Alert type="success" message="This is a success alert!" duration={3000} onClose={() => setShowAlert(prev => ({ ...prev, success: false }))} />
          )}
          {showAlert.error && (
            <Alert type="error" message="This is an error alert!" duration={3000} onClose={() => setShowAlert(prev => ({ ...prev, error: false }))} />
          )}
          {showAlert.warning && (
            <Alert type="warning" message="This is a warning alert!" duration={3000} onClose={() => setShowAlert(prev => ({ ...prev, warning: false }))} />
          )}
          {showAlert.info && (
            <Alert type="info" message="This is an info alert!" duration={3000} onClose={() => setShowAlert(prev => ({ ...prev, info: false }))} />
          )}
        </div>
      </section>

      <section className="max-w-4xl mx-auto space-y-4">
        <h2 className="text-2xl font-semibold text-gray-700">Spinners</h2>
        <div className="flex flex-wrap gap-4">
          <Spinner size="xs"/>
          <Spinner size="sm" color="red"/>
          <Spinner size="md" color="green"/>
          <Spinner size="lg" color="blue"/>
          <Spinner size="xl" color="purple"/>
        </div>
      </section>


      {/* Dropdown Section */}
      <section className="max-w-4xl mx-auto space-y-6">
        <h2 className="text-2xl font-semibold text-gray-700">Dropdowns</h2>
        <div className="flex flex-wrap gap-6">
          {/* Searchable with icons */}
          <div className="w-64">
            <p className="text-gray-600 mb-1">Searchable with icons</p>
            <Dropdown
              options={dropdownOptions}
              placeholder="Select an option"
              searchable
              onChange={setDropdownValue1}
            />
            {dropdownValue1 && <p className="text-gray-700 mt-1">Selected: {dropdownValue1}</p>}
          </div>

          {/* Non-searchable without icons */}
          <div className="w-64">
            <p className="text-gray-600 mb-1">Non-searchable without icons</p>
            <Dropdown
              options={dropdownOptions.map(opt => ({ label: opt.label, value: opt.value }))}
              placeholder="Select option"
              searchable={false}
              onChange={setDropdownValue2}
            />
            {dropdownValue2 && <p className="text-gray-700 mt-1">Selected: {dropdownValue2}</p>}
          </div>
        </div>
      </section>

      {/* ProgressBar Section */}
      <section className="max-w-4xl mx-auto space-y-6">
        <h2 className="text-2xl font-semibold text-gray-700">Progress Bars</h2>
        <div className="space-y-4">
          <div>
            <p className="text-gray-600 mb-1">Small Blue with label</p>
            <ProgressBar value={progressValue} size="sm" color="blue" showLabel />
          </div>
          <div>
            <p className="text-gray-600 mb-1">Medium Green without label</p>
            <ProgressBar value={progressValue} size="md" color="green" />
          </div>
          <div>
            <p className="text-gray-600 mb-1">Large Red with custom label</p>
            <ProgressBar value={progressValue} size="lg" color="red" showLabel label="Loading" />
          </div>
          <div className="flex gap-4 mt-2">
            <Button size="sm" color="blue" onClick={() => setProgressValue(Math.min(progressValue + 10, 100))}>+10%</Button>
            <Button size="sm" color="red" onClick={() => setProgressValue(Math.max(progressValue - 10, 0))}>-10%</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AllVariantsDemo;
