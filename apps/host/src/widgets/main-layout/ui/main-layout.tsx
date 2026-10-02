import { Outlet } from "react-router-dom";
import { Header } from "../../header/ui/header";

/**
 * Structural Layout Widget.
 * Handles global viewport grid, positions the header, and mounts remote page nodes into the main view slot.
 */
export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
      {/* Global Embedded Top Bar */}
      <Header />

      {/* Dynamic Workspace Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>
    </div>
  );
};
