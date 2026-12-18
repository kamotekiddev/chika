"use client";

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { DialogTitle, DialogDescription } from "@headlessui/react";

import Modal from "@/components/Modal";
import FormAlert from "@/components/auth/FormAlert";

interface Props {
  conversationId: string;
  chatName: string;
  memberCount: number;
  isOpen: boolean;
  onClose: () => void;
}

const DeleteConversationModal = ({
  conversationId,
  chatName,
  memberCount,
  isOpen,
  onClose,
}: Props) => {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const handleClose = () => {
    if (deleting) return;
    setError("");
    onClose();
  };

  const handleDelete = async () => {
    setDeleting(true);
    setError("");
    try {
      await axios.delete(`/api/conversations/${conversationId}`);
      onClose();
      router.replace("/chats");
      router.refresh();
    } catch {
      setError("Couldn't delete this chat. Try again.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="small">
      <div className="flex flex-col gap-2.5">
        <DialogTitle className="font-display text-2xl font-extrabold tracking-[-0.01em]">
          Delete {chatName}?
        </DialogTitle>
        <DialogDescription className="text-[15px] leading-[1.45] text-ink-muted">
          The chat and all its messages are removed for all {memberCount}{" "}
          members. This can&apos;t be undone.
        </DialogDescription>
        {error && <FormAlert>{error}</FormAlert>}
        <div className="mt-2.5 flex flex-wrap justify-end gap-2.5">
          <button
            type="button"
            onClick={handleClose}
            className="h-12 rounded-full px-5 text-[15px] font-bold text-ube transition-colors hover:bg-lilac-200"
          >
            Keep chat
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="h-12 rounded-full bg-danger px-[22px] text-[15px] font-bold text-white transition-colors hover:bg-[#961F18] disabled:cursor-default disabled:opacity-70"
          >
            {deleting ? "Deleting…" : "Delete for everyone"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConversationModal;
