import { HelmetProvider } from "react-helmet-async";
import { createBrowserRouter, Navigate, Outlet, RouterProvider, ScrollRestoration } from "react-router-dom";
import DemoNotice from "@/components/DemoNotice";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";
import Notice from "@/pages/Notice";
import ProjectDetail from "@/pages/ProjectDetail";
import Projects from "@/pages/Projects";
import Services from "@/pages/Services";

const Layout = () => (
  <>
    <Header />
    <main id="contenido">
      <Outlet />
    </main>
    <Footer />
    <DemoNotice business="Easywood" />
    <ScrollRestoration />
  </>
);

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "la-empresa", element: <About /> },
      { path: "servicios", element: <Services /> },
      { path: "nuestros-trabajos", element: <Projects /> },
      { path: "nuestros-trabajos/:slug", element: <ProjectDetail /> },
      { path: "contacto", element: <Contact /> },
      { path: "aviso", element: <Notice /> },
      // Direcciones antiguas
      { path: "proyectos/*", element: <Navigate to="/nuestros-trabajos" replace /> },
      ...["aviso-legal", "politica-privacidad", "politica-cookies"].map((path) => ({
        path,
        element: <Navigate to="/aviso" replace />,
      })),
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return (
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  );
}
