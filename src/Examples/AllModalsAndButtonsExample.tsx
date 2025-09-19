import { useState } from "react";
import { Modal } from "compoui";
import { Button } from "compoui";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import { Tooltip } from "compoui";

const AllModalsAndButtonsExample = () => {
  const [basicOpen, setBasicOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [nonClosableOpen, setNonClosableOpen] = useState(false);

  const handleConfirm = () => {
    alert("Confirmed!");
  };

  const handleCancel = () => {
    alert("Cancelled!");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center space-y-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Modals & Buttons Demo</h1>

      {/* MODAL SECTION */}
      <div className="w-full max-w-4xl bg-white p-6 rounded-2xl shadow-lg space-y-6">
        <h2 className="text-2xl font-semibold text-gray-700">Open Modals</h2>
        <div className="flex flex-wrap gap-4">
          <Button color="blue" onClick={() => setBasicOpen(true)}>
            Basic Modal
          </Button>
          <Button color="green" onClick={() => setConfirmOpen(true)}>
            Confirm Modal
          </Button>
          <Button color="purple" onClick={() => setCustomOpen(true)}>
            Custom Content Modal
          </Button>
          <Button color="red" onClick={() => setNonClosableOpen(true)}>
            Non-Closable Modal
          </Button>
        </div>
      </div>

      {/* BUTTON SIZES SECTION */}
      <div className="w-full max-w-4xl bg-white p-6 rounded-2xl shadow-lg space-y-4">
        <h2 className="text-2xl font-semibold text-gray-700">Buttons by Size</h2>
        <div className="flex flex-wrap gap-4">
          <Button size="sm" color="blue" onClick={() => alert("Small Blue")}>Small Blue</Button>
          <Button size="md" color="green" onClick={() => alert("Medium Green")}>Medium Green</Button>
          <Button size="lg" color="red" onClick={() => alert("Large Red")}>Large Red</Button>
        </div>
      </div>

      {/* BUTTON ICONS SECTION */}
      <div className="w-full max-w-4xl bg-white p-6 rounded-2xl shadow-lg space-y-4">
        <h2 className="text-2xl font-semibold text-gray-700">Buttons with Icons</h2>
        <div className="flex flex-wrap gap-4">
          <Button size="md" color="purple" leftIcon={ArrowRight}>
            Left Icon
          </Button>
          <Button size="md" color="orange" rightIcon={ArrowRight}>
            Right Icon
          </Button>
          <Button size="md" color="teal" leftIcon={ArrowLeft} rightIcon={ArrowRight}>
            Both Icons
          </Button>
        </div>
      </div>

        <div className="w-full max-w-4xl bg-white p-6 rounded-2xl shadow-lg space-y-4">
        <h2 className="text-2xl font-semibold text-gray-700">Tooltips</h2>
        <div className="flex flex-wrap gap-4">
        {/* Top Tooltip */}
        <Tooltip content="top tooltip" position="top">
          <Button color="stone" leftIcon={ArrowUp}>
            top Tooltip
          </Button>
        </Tooltip>

        {/* Right Tooltip */}
        <Tooltip content="right tooltip" position="right">
          <Button color="slate" leftIcon={ArrowRight}>
            right Tooltip
          </Button>
        </Tooltip>

        {/* Bottom Tooltip */}
        <Tooltip content="bottom tooltip" position="bottom">
          <Button color="indigo" leftIcon={ArrowDown}>
            bottom Tooltip
          </Button>
        </Tooltip>

        {/* Left Tooltip */}
        <Tooltip content="left tooltip" position="left">
          <Button color="lime" leftIcon={ArrowLeft}>
            left Tooltip
          </Button>
        </Tooltip>
        </div>
      </div>

      {/* MODALS */}
      <Modal
        isOpen={basicOpen}
        onClose={() => setBasicOpen(false)}
        title="Hello World"
        description="This is a simple modal example"
      />

      <Modal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Confirm Action"
        description="Are you sure you want to perform this action?"
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        confirmText="Yes, do it"
        cancelText="No, cancel"
        confirmColor="red"
      />

      <Modal
        isOpen={customOpen}
        onClose={() => setCustomOpen(false)}
        title="Custom Form"
      >
        <form className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Your name"
            className="border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <input
            type="email"
            placeholder="Your email"
            className="border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </form>
      </Modal>

      <Modal
        isOpen={nonClosableOpen}
        onClose={() => setNonClosableOpen(false)}
        title="Important Notice"
        description="You cannot close this modal by clicking outside or using the close button."
        showCloseButton={false}
        closeOnBackdrop={false}
        confirmText="Understood"
        onConfirm={() => setNonClosableOpen(false)}
      />
    </div>
  );
};

export default AllModalsAndButtonsExample;
