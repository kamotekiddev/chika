import EmptyState from "@/components/EmptyState";

// On phones the people list fills the screen, so this pane shows on desktop only.
const People = () => (
  <div className="hidden h-full lg:block">
    <EmptyState />
  </div>
);

export default People;
