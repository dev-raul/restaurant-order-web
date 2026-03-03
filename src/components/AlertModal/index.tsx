import React from "react";
import { Loader } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui";

export interface AlertModalProps {
  open: boolean;
  title: string;
  description: string;
  hiddenCloseButton?: boolean;
  closeButtonText?: string;
  successButtonText?: string;
  onSuccess?: () => Promise<void>;
  onClose?: () => void;
  onCloseModal: () => void;
}

export function AlertModal({
  open,
  description,
  title,
  closeButtonText,
  hiddenCloseButton,
  onClose,
  onSuccess,
  successButtonText,
  onCloseModal,
}: AlertModalProps) {
  const [loading, setLoading] = React.useState(false);

  return (
    <AlertDialog open={open} onOpenChange={(open) => !open && onCloseModal?.()}>
      <AlertDialogContent data-testid="modal-alert-content">
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          {!hiddenCloseButton && (
            <AlertDialogCancel
              data-testid="modal-alert-cancel-button"
              onClick={onClose}
              disabled={loading}
            >
              {closeButtonText}
            </AlertDialogCancel>
          )}
          <AlertDialogAction
            data-testid="modal-alert-confirm-button"
            disabled={loading}
            className="min-w-[100px] gap-2"
            onClick={async (e) => {
              e.preventDefault();
              try {
                setLoading(true);
                await onSuccess?.();
                onCloseModal();
              } catch (err) {
                throw err;
              } finally {
                setLoading(false);
              }
            }}
          >
            {successButtonText}
            {loading && <Loader className="animate-spin" size={20} />}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
