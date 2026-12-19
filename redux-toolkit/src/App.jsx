import { Routes, Route } from "react-router-dom";
import { ExplorePage } from "./pages/ExplorePage";
import { CollectionPage } from "./pages/CollectionPage";
import { Favourites } from "./pages/Favourites";
import { Sidebar } from "./components/Sidebar";
import { Toaster } from "react-hot-toast"
export const App = () => {

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#0c0a14] text-white w-full overflow-x-clip">
      <Sidebar />
      <main className="flex-1 min-w-0 flex flex-col pb-16 md:pb-0">
        <Routes>
          <Route path="/" element={<ExplorePage />} />
          <Route path="/collection" element={<CollectionPage />} />
          <Route path="/favourites" element={<Favourites />} />
        </Routes>
        <Toaster position="bottom-right" />
      </main>
    </div>
  );
}
