import { Link } from "react-router-dom";
import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";

export default function NotFound() {
  return (
    <div className="wrap pb-24 pt-36 md:pb-32 md:pt-44">
      <Seo title="Página no encontrada · Easywood" description="Esta página no existe." />
      <PageTitle title="Esta página no existe">Puede que el enlace sea antiguo. Los trabajos y los servicios siguen aquí.</PageTitle>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link to="/nuestros-trabajos" className="btn btn-bark">Ver trabajos</Link>
        <Link to="/" className="btn">Ir a la portada</Link>
      </div>
    </div>
  );
}
