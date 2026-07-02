'use client';

import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';

interface DeleteConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting: boolean;
  title?: string;
  message?: string;
}

export function DeleteConfirmDialog({
  open,
  onClose,
  onConfirm,
  isDeleting,
  title = 'Excluir tarefa',
  message = 'Tem certeza que deseja excluir esta tarefa?',
}: DeleteConfirmDialogProps) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-gray-600">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onClose} disabled={isDeleting}>
          Cancelar
        </Button>
        <Button type="button" variant="danger" onClick={onConfirm} isLoading={isDeleting}>
          Excluir
        </Button>
      </div>
    </Modal>
  );
}
