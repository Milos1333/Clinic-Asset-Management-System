import { useContext, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Table } from "antd";
import { KlinikaContext } from "../../context/KlinikaContext";
import "./osnovnaSredstva.style.css";
import { osnovnaSredstvaKolone } from "./components/OsnovnaSredstvaKolone";
import SredstvoModal from "../../components/osnovnaSredstvaModal/SredstvoModal";
import ExportButtons from "../../components/exportButtons/ExportButtons";

const OsnovnaSredstva = () => {
  const { sredstva } = useContext(KlinikaContext);
  const tableContainerRef = useRef(null);
  const [activeSredstvo, setActiveSredstvo] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const handleOpenModal = (record) => {
    setActiveSredstvo(record);
    navigate(`${location.pathname}?id=${record.id}`);
  };

  const handleCloseModal = () => {
    setActiveSredstvo(null);
    navigate(location.pathname);
  };

  return (
    <div className="osnovna-sredstva">
      <div className="osnovna-sredstva-buttons">
        <ExportButtons data={sredstva} />
      </div>

      <div className="container-osnovna-sredstva" ref={tableContainerRef}>
        <Table
          className="osnovna-sredstva-tabela"
          columns={osnovnaSredstvaKolone(sredstva)}
          pagination={{ pageSize: 19 }}
          dataSource={sredstva}
          rowKey="id"
          size="small"
          onRow={(record) => ({
            onClick: () => handleOpenModal(record),
          })}
          locale={{ emptyText: "Nema dostupnih sredstava za navedenu kliniku" }}
        />

        <SredstvoModal
          visible={activeSredstvo}
          onCancel={handleCloseModal}
          selectedSredstvo={activeSredstvo}
        />
      </div>
    </div>
  );
};

export default OsnovnaSredstva;
