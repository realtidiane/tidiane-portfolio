import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectPage = lazy(() => import("./pages/ProjectPage"));
import { LoadingProvider, markSiteRevealed } from "./context/LoadingProvider";
import ChatWidget from "./components/Chat/ChatWidget";

const App = () => {
  useEffect(() => {
    // L'application demarre : l'ecran de chargement ne sera plus rejoue
    // lorsqu'on revient a l'accueil via "Back to Home".
    markSiteRevealed();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <LoadingProvider>
              <Suspense>
                <MainContainer>
                  <Suspense>
                    <CharacterModel />
                  </Suspense>
                </MainContainer>
              </Suspense>
            </LoadingProvider>
          }
        />
        <Route
          path="/projets"
          element={
            <Suspense fallback={<div className="page-loading">Chargement…</div>}>
              <Projects />
            </Suspense>
          }
        />
        <Route
          path="/projets/:slug"
          element={
            <Suspense fallback={<div className="page-loading">Chargement…</div>}>
              <ProjectPage />
            </Suspense>
          }
        />
        {/* Ancienne adresse de la page des projets. */}
        <Route path="/myworks" element={<Navigate to="/projets" replace />} />
        {/* Ancienne page du jeu d'echecs, supprimee. */}
        <Route path="/play" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ChatWidget />
    </BrowserRouter>
  );
};

export default App;
