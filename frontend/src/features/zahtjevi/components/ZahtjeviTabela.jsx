import { Table, Button } from "antd";
import { useContext } from "react";
import { KlinikaContext } from "../../../context/KlinikaContext";
import { zahtjeviKolone } from "../components/ZahtjeviKolone";
import "../zahtjevi.style.css";

const ZahtjeviTabela = ({ onOpenForm, onDetalji, onPotvrda }) => {
  const { zahtjevi } = useContext(KlinikaContext);

  return (
    <>
      <Button
        type="primary"
        onClick={onOpenForm}
        className="button-kreiranje-zahtjeva"
      >
        Kreiraj novi zahtjev
      </Button>
      <div className="zahtjevi-tabela">
        <Table
          columns={zahtjeviKolone(onDetalji, onPotvrda, zahtjevi)}
          dataSource={zahtjevi}
          pagination={{ pageSize: 19 }}
          size="small"
          rowKey="id"
          locale={{
            emptyText: <div>Trenutno nema dostupnih zahtjeva.</div>,
          }}
        />
      </div>
    </>
  );
};

export default ZahtjeviTabela;
