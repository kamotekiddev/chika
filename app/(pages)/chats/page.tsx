import EmptyState from "@/components/EmptyState";

// On phones the chats list fills the screen, so this pane shows on desktop only.
const Chats = () => (
  <div className="hidden h-full lg:block">
    <EmptyState message="Who are you catching up with? Pick a chat from your list, or find someone in People to start a new one." />
  </div>
);

export default Chats;
