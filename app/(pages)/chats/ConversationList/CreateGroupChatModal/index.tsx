"use client";

import axios from "axios";
import { FormEvent, useMemo, useState } from "react";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { FiSearch, FiX } from "react-icons/fi";
import { twMerge } from "tailwind-merge";

import type { PublicUser } from "@/libs/publicUser";
import Modal from "@/components/Modal";
import Input from "@/components/Input";
import Avatar from "@/components/Avatar";
import FormAlert from "@/components/auth/FormAlert";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  users: PublicUser[];
}

const MIN_MEMBERS = 2;

const CreateGroupChatModal = ({ isOpen, onClose, users }: Props) => {
  const [name, setName] = useState("");
  const [memberIds, setMemberIds] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [nameError, setNameError] = useState("");
  const [membersError, setMembersError] = useState("");
  const [formError, setFormError] = useState("");

  const members = users.filter((user) => memberIds.includes(user.id));
  const visibleUsers = useMemo(() => {
    const term = query.trim().toLowerCase();
    return [...users]
      .sort((a, b) => (a.name ?? "").localeCompare(b.name ?? ""))
      .filter((user) => !term || user.name?.toLowerCase().includes(term));
  }, [users, query]);

  const reset = () => {
    setName("");
    setMemberIds([]);
    setQuery("");
    setNameError("");
    setMembersError("");
    setFormError("");
  };

  const handleClose = () => {
    if (submitting) return;
    reset();
    onClose();
  };

  const toggle = (id: string) => {
    setMembersError("");
    setMemberIds((current) =>
      current.includes(id)
        ? current.filter((memberId) => memberId !== id)
        : [...current, id]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");
    const missingName = !name.trim();
    const tooFew = memberIds.length < MIN_MEMBERS;
    setNameError(missingName ? "Give the group a name." : "");
    setMembersError(
      tooFew
        ? `Add ${MIN_MEMBERS - memberIds.length} more ${
            MIN_MEMBERS - memberIds.length === 1 ? "person" : "people"
          }. A group needs at least ${MIN_MEMBERS}.`
        : ""
    );
    if (missingName || tooFew) return;

    setSubmitting(true);
    try {
      await axios.post("/api/conversations", {
        name: name.trim(),
        members: memberIds,
        isGroup: true,
      });
      setSubmitting(false);
      reset();
      onClose();
    } catch {
      setSubmitting(false);
      setFormError("Couldn't create the group. Try again.");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div>
          <DialogTitle className="font-display text-[26px] font-extrabold tracking-[-0.02em]">
            New group chat
          </DialogTitle>
          <DialogDescription className="mt-1 text-sm text-ink-muted">
            Name it and add at least {MIN_MEMBERS} people.
          </DialogDescription>
        </div>

        <Input
          label="Group name"
          name="group-name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setNameError("");
          }}
          error={nameError}
          disabled={submitting}
        />

        <fieldset className="flex min-w-0 flex-col gap-2">
          <legend className="mb-2 text-sm font-semibold">
            Members{" "}
            <span className="font-medium text-ink-muted">
              · {members.length} added
            </span>
          </legend>

          {!!members.length && (
            <ul className="flex flex-wrap gap-2">
              {members.map((member) => (
                <li
                  key={member.id}
                  className="flex items-center gap-1.5 rounded-full bg-lilac-200 p-1 pl-1 text-sm font-semibold"
                >
                  <Avatar
                    user={member}
                    size="sm"
                    showStatus={false}
                    className="h-[26px] w-[26px]"
                    textClassName="text-[10px]"
                  />
                  {member.name}
                  <button
                    type="button"
                    onClick={() => toggle(member.id)}
                    aria-label={`Remove ${member.name}`}
                    className="grid h-[26px] w-[26px] place-items-center rounded-full text-ube hover:bg-lilac-300"
                  >
                    <FiX
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                      strokeWidth={2.6}
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <label className="flex h-[42px] items-center gap-2 rounded-full border border-lilac-400 bg-white px-3.5 text-ink-faint">
            <FiSearch aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="sr-only">Add people</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Add people"
              className="w-full border-0 bg-transparent p-0 text-sm text-ink focus:ring-0"
            />
          </label>

          <div className="flex max-h-[220px] flex-col overflow-y-auto">
            {!users.length && (
              <p className="px-2.5 py-3 text-sm text-ink-muted">
                No one else is on Chika yet.
              </p>
            )}
            {!!users.length && !visibleUsers.length && (
              <p className="px-2.5 py-3 text-sm text-ink-muted">
                No one matches &ldquo;{query.trim()}&rdquo;.
              </p>
            )}
            {visibleUsers.map((user) => {
              const checked = memberIds.includes(user.id);
              return (
                <label
                  key={user.id}
                  className={twMerge(
                    "flex cursor-pointer items-center gap-3 rounded-[14px] px-2.5 py-2 text-[15px] font-medium transition-colors hover:bg-lilac-100",
                    checked && "bg-lilac-200 font-semibold hover:bg-lilac-200"
                  )}
                >
                  <Avatar
                    user={user}
                    size="sm"
                    showStatus={false}
                    className="h-[34px] w-[34px]"
                  />
                  <span className="min-w-0 flex-1 truncate">{user.name}</span>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(user.id)}
                    className="h-5 w-5 rounded-md border-lilac-400 text-ube focus:ring-ube"
                  />
                </label>
              );
            })}
          </div>

          {membersError && (
            <p className="text-[13px] font-medium text-danger">
              {membersError}
            </p>
          )}
        </fieldset>

        {formError && <FormAlert>{formError}</FormAlert>}

        <div className="flex justify-end gap-2.5">
          <button
            type="button"
            onClick={handleClose}
            className="h-12 rounded-full px-5 text-[15px] font-bold text-ube transition-colors hover:bg-lilac-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="h-12 rounded-full bg-kamote px-[22px] text-[15px] font-bold text-white transition-colors hover:bg-kamote-dark disabled:cursor-default disabled:opacity-70"
          >
            {submitting ? "Creating…" : "Create group"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateGroupChatModal;
