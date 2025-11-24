import { Divider, Typography } from "antd";
import "./izvještajIstorijaSredstva.style.css";
import logoKlinike from "../../assets/logo-klinike.png";
import { KlinikaContext } from "../../context/KlinikaContext";
import { useContext } from "react";
import { kreirajSekcije } from "./sekcije/sekcijeIstorija";

const { Title, Text } = Typography;

const statusBoje = {
  Aktivno: "green",
  "Na popravci": "orange",
  Otpisano: "red",
};

const IzvještajIstorijaSredstva = ({ record }) => {
  const { klinika } = useContext(KlinikaContext);

  const sekcije = kreirajSekcije(record, statusBoje);

  if (!record) return null;

  return (
    <section className="izvještaj-container">
      <header className="izvještaj-header">
        <img src={logoKlinike} alt="Logo Klinike" className="izvještaj-logo" />
        <Title level={3} className="izvještaj-title">
          IZVJEŠTAJ O ISTORIJI SREDSTVA
        </Title>
        <Text type="secondary" className="izvještaj-subtitle">
          KLINIKA: {klinika.naziv}
        </Text>
      </header>

      {sekcije.map((sekcija, i) => (
        <div key={i}>
          <Divider />
          <section className="izvještaj-section">
            <h3>{sekcija.naslov}</h3>
            {sekcija.polja.map((polje, j) => (
              <p key={j}>
                <strong>{polje.label}:</strong>{" "}
                {polje.color ? (
                  <span style={{ color: polje.color }}>{polje.value}</span>
                ) : (
                  polje.value
                )}
              </p>
            ))}
          </section>
        </div>
      ))}

      <footer className="izvještaj-footer">
        <p>______________________________</p>
        <Text strong>Potpis odgovorne osobe</Text>
      </footer>
    </section>
  );
};

export default IzvještajIstorijaSredstva;
