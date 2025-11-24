import { Table, Modal, Button } from "antd";
import { useContext, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { KlinikaContext } from "../../context/KlinikaContext";
import { istorijaKolone } from "./components/Istorijakolone";
import PrintIstorijaSredstva from "../../components/izvještajIstorijaSredstva/IzvještajIstorijaSredstva";
import "./istorija.style.css";
import { useLocation, useNavigate } from "react-router-dom";

const Istorija = () => {
  const { istorija } = useContext(KlinikaContext);
  const [selectedActive, setSelectedActive] = useState(null);

  const printRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handlePrint = useReactToPrint({
    contentRef: printRef,
  });

  const handleOpenModal = (record) => {
    setSelectedActive(record);
    navigate(`${location.pathname}?id=${record.id}`);
  };

  const handleCloseModal = () => {
    setSelectedActive(null);
    navigate(location.pathname);
  };

  return (
    <div className="istorija-container">
      <div className="istorija-tabela">
        <Table
          columns={istorijaKolone(handleOpenModal, istorija)}
          dataSource={istorija}
          size="small"
          rowKey="id"
          pagination={{ pageSize: 20 }}
          locale={{
            emptyText: (
              <div className="empty-content-table">
                Trenutno nema dostupne istorije za izabranu kliniku.
              </div>
            ),
          }}
        />
      </div>

      <Modal
        open={selectedActive}
        onCancel={handleCloseModal}
        footer={[
          <Button key="close" onClick={handleCloseModal}>
            Zatvori
          </Button>,
          <Button key="print" type="primary" onClick={handlePrint}>
            Štampaj
          </Button>,
        ]}
        width={600}
      >
        <div ref={printRef}>
          <PrintIstorijaSredstva record={selectedActive} />
        </div>
      </Modal>
    </div>
  );
};

export default Istorija;
