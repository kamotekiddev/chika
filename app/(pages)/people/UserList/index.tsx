"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";

import { Conversation } from "@prisma/client";
import type { PublicUser } from "@/libs/publicUser";
import LoadingModal from "@/components/LoadingModal";
import FormAlert from "@/components/auth/FormAlert";
import useActiveUserList from "@/hooks/useActiveUserList";
import UserListItem from "./UserListItem";

interface Props {
  users?: PublicUser[];
}

const UserList = ({ users = [] }: Props) => {
  const router = useRouter();
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const { members } = useActiveUserList();

  const handleSelect = async (user: PublicUser) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/conversations", {
        method: "POST",
        body: JSON.stringify({ userId: user.id }),
      });
      if (!response.ok) throw new Error(String(response.status));
      const data: Conversation = await response.json();
      router.push(`/chats/${data.id}`);
    } catch {
      setLoading(false);
      setError(
        `Couldn't open your chat with ${user.name ?? "them"}. Try again.`
      );
    }
  };

  const { online, offline } = useMemo(() => {
    const term = query.trim().toLowerCase();
    const matches = users
      .filter((user) => !term || user.name?.toLowerCase().includes(term))
      .sort((a, b) => (a.name ?? "").localeCompare(b.name ?? ""));
    const isOnline = (user: PublicUser) =>
      !!user.email && members.includes(user.email);
    return {
      online: matches.filter(isOnline),
      offline: matches.filter((user) => !isOnline(user)),
    };
  }, [users, query, members]);

  const onlineCount = users.filter(
    (user) => user.email && members.includes(user.email)
  ).length;

  return (
    <>
      {isLoading && <LoadingModal />}
      <section
        aria-label="People"
        className="flex min-h-0 flex-col overflow-hidden bg-lilac-50 lg:border-r lg:border-lilac-300 lg:bg-lilac-100"
      >
        <header className="flex flex-col gap-4 rounded-b-[28px] bg-ube px-5 pb-5 pt-7 lg:rounded-none lg:bg-transparent lg:pb-4 lg:pt-6">
          <div className="flex items-baseline justify-between">
            <h1 className="font-display text-[32px] font-extrabold tracking-[-0.02em] text-white lg:text-[26px] lg:text-ink">
              People
            </h1>
            {onlineCount > 0 && (
              <span className="text-[13px] text-lilac-soft lg:text-ink-muted">
                {onlineCount} online
              </span>
            )}
          </div>
          <label className="flex h-11 items-center gap-2 rounded-full bg-ube-light px-4 text-lilac-soft lg:h-10 lg:border lg:border-lilac-400 lg:bg-white lg:text-ink-faint">
            <FiSearch aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="sr-only">Search people</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search people"
              className="w-full border-0 bg-transparent p-0 text-[15px] text-white placeholder:text-lilac-soft focus:ring-0 lg:text-sm lg:text-ink lg:placeholder:text-ink-faint"
            />
          </label>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-2 py-3 lg:px-3 lg:pt-0">
          {error && (
            <div className="px-1 pb-2">
              <FormAlert>{error}</FormAlert>
            </div>
          )}
          {!users.length && (
            <p className="px-4 py-10 text-center text-sm text-ink-muted">
              No one else is here yet. Share Chika with a friend to start
              chatting.
            </p>
          )}
          {!!users.length && !online.length && !offline.length && (
            <p className="px-4 py-10 text-center text-sm text-ink-muted">
              No one matches &ldquo;{query.trim()}&rdquo;.
            </p>
          )}
          {!!online.length && (
            <>
              <h2 className="px-3 pb-1 pt-2 text-xs font-bold text-ube">
                Online now
              </h2>
              {online.map((user) => (
                <UserListItem
                  key={user.id}
                  user={user}
                  isOnline
                  onSelect={handleSelect}
                />
              ))}
            </>
          )}
          {!!offline.length && (
            <>
              <h2 className="px-3 pb-1 pt-3 text-xs font-bold text-ink-muted">
                {online.length ? "Everyone else" : "Everyone"}
              </h2>
              {offline.map((user) => (
                <UserListItem
                  key={user.id}
                  user={user}
                  isOnline={false}
                  onSelect={handleSelect}
                />
              ))}
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default UserList;
