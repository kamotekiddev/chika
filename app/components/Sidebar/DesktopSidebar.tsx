import Link from "next/link";
import type { PublicUser } from "@/libs/publicUser";
import SidebarList from "./SidebarList";
import UserButton from "../UserButton";
import Logo from "../Logo";

interface Props {
  user: PublicUser | null;
}

const DesktopSidebar = ({ user }: Props) => {
  return (
    <nav
      aria-label="Main"
      className="hidden flex-col gap-7 bg-ube px-4 py-6 lg:flex"
    >
      <Link
        href="/chats"
        className="self-start rounded-lg px-2"
        aria-label="Chika home"
      >
        <Logo />
      </Link>
      <SidebarList />
      <div className="mt-auto">
        <UserButton user={user} />
      </div>
    </nav>
  );
};

export default DesktopSidebar;
