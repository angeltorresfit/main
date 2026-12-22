import HomePage from "./pages/index.jsx";
import LinksPage from "./pages/links.jsx";

/** "/" es la página del método; "/links" el linktree para la bio. */
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
  if (path === "/links") return <LinksPage />;
  return <HomePage />;
}
