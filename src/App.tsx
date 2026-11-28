import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Portfolio from "./pages/Portfolio";
import Career from "./pages/Career";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import ExperienceDetail from "./pages/ExperienceDetail";
import BlogList from "./pages/BlogList";
import BlogDetail from "./pages/BlogDetail";
import DesignMode from "./pages/DesignMode";

function App() {
  return (
    <Router>
      <Routes>
        {/* Standalone, full-bleed — no header/footer chrome */}
        <Route path="/design" element={<DesignMode />} />
        <Route
          path="*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<Portfolio />} />
                <Route path="/career" element={<Career />} />
                <Route path="/career/:id" element={<ExperienceDetail />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:id" element={<ProjectDetail />} />
                <Route path="/blogs" element={<BlogList />} />
                <Route path="/blogs/:id" element={<BlogDetail />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
