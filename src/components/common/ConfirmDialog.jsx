
import { AlertTriangle } from "lucide-react";
import Modal from "./Modal";
import Button from "./Button";

function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger",
  loading = false
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={loading ? undefined : onClose}
      title={title}
      size="sm"
      closeOnOverlay={!loading}
    >
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 rounded-full bg-red-50 p-4">
          <AlertTriangle
            size={30}
            className="text-red-600"
          />
        </div>

        <p className="text-sm leading-6 text-gray-600">
          {message}
        </p>

        <div className="mt-6 flex w-full justify-end gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={loading}
          >
            {cancelText}
          </Button>

          <Button
            variant={variant}
            onClick={onConfirm}
            loading={loading}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
