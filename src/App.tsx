import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Portfolio from "./pages/Portfolio";

const Career = lazy(() => import("./pages/Career"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const ExperienceDetail = lazy(() => import("./pages/ExperienceDetail"));
const BlogList = lazy(() => import("./pages/BlogList"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const DesignMode = lazy(() => import("./pages/DesignMode"));

function App() {
  return (
    <Router>
      <Suspense fallback={<div className="min-h-svh bg-night" />}>
        <Routes>
          {/* Standalone, full-bleed: no header/footer chrome */}
          <Route path="/design" element={<DesignMode />} />
          <Route
            path="*"
            element={
              <Layout>
                <Suspense fallback={<div className="min-h-[60vh]" />}>
                  <Routes>
                    <Route path="/" element={<Portfolio />} />
                    <Route path="/career" element={<Career />} />
                    <Route path="/career/:id" element={<ExperienceDetail />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/projects/:id" element={<ProjectDetail />} />
                    <Route path="/blogs" element={<BlogList />} />
                    <Route path="/blogs/:id" element={<BlogDetail />} />
                  </Routes>
                </Suspense>
              </Layout>
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
