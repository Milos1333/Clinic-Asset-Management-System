import { KlinikaContext } from "../../context/KlinikaContext";
import { useNavigate } from "react-router-dom";
import "./landingPage.style.css";
import { useContext } from "react";
import KlinikaPadajuciMeni from "../../components/klinikaPadajuciMeni/KlinikaPadajuciMeni";

const LandingPage = () => {
  const { klinika, msg } = useContext(KlinikaContext);
  const navigate = useNavigate();

  const handleNastavi = async () => {
    if (!klinika) {
      msg.warning("Morate da izaberete jednu kliniku!");
      return;
    }

    navigate(`/${klinika.id}/statistika`);
  };

  return (
    <div className="landing-page">
      <h1>Upravljanje osnovnim sredstvima Kliničkog centra</h1>
      {/* Padajući meni za izbor klinike */}
      <KlinikaPadajuciMeni />
      <button onClick={handleNastavi}>Nastavi</button>
    </div>
  );
};

export default LandingPage;
