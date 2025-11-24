import NavigacijeStatistika from "../../components/navigacijaStatistika/NavStatistika";
import "./statistika.style.css";
import { Outlet, useParams } from "react-router-dom";

const Statistika = () => {
  const { grupaId } = useParams();

  return (
    <div className="statistika-pocetna">
      <NavigacijeStatistika grupaId={grupaId} />
      <div className="statistika-content">
        <Outlet />
      </div>
    </div>
  );
};

export default Statistika;
