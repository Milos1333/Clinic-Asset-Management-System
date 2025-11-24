import { useContext, useRef } from "react";
import { Modal, Divider, Button, Typography } from "antd";
import { useReactToPrint } from "react-to-print";
import logoKlinike from "../../../assets/logo-klinike.png";
import { KlinikaContext } from "../../../context/KlinikaContext";
import { useLocation, useNavigate } from "react-router-dom";
import IzvjestajSection from "./components/IzvjestajPotvrdaSection";

const { Title, Text } = Typography;

const PotvrdaModal = ({ open, onClose, zahtjev }) => {
  const { klinika } = useContext(KlinikaContext);
  const printRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handlePrint = useReactToPrint({
    contentRef: printRef,
  });

  if (!zahtjev) return null;

  const handleClose = () => {
    if (onClose) onClose();
    navigate(location.pathname);
  };
  return (
    <Modal
      className="modal-potvrda"
      open={open}
      onCancel={handleClose}
      footer={null}
      width={550}
    >
      <section className="izvještaj-container" ref={printRef}>
        <header className="izvještaj-header">
          <img
            src={logoKlinike}
            alt="Logo Klinike"
            className="izvještaj-logo"
          />
          <Title level={3} className="izvještaj-title">
            KLINIČKA POTVRDA ZAHTJEVA
          </Title>
          <Text type="secondary" className="izvještaj-subtitle">
            KLINIKA: {klinika.naziv}
          </Text>
        </header>

        <Divider />

        <IzvjestajSection zahtjev={zahtjev} />

        <footer className="izvještaj-footer">
          <p>______________________________</p>
          <Text strong>Potpis odgovorne osobe</Text>
        </footer>
      </section>
      <Divider />
      <div style={{ textAlign: "right" }}>
        <Button onClick={onClose} style={{ marginRight: 8 }}>
          Zatvori
        </Button>
        <Button type="primary" onClick={handlePrint}>
          Štampaj
        </Button>
      </div>
    </Modal>
  );
};

export default PotvrdaModal;
