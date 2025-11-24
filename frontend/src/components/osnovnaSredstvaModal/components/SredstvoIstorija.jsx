import { useRef, useState } from "react";
import { Card, List, Button, Modal } from "antd";
import { PrinterOutlined } from "@ant-design/icons";
import { useReactToPrint } from "react-to-print";
import { formatDatum } from "../../../utils/formaDatum";
import IzvještajIstorijaSredstva from "../../izvještajIstorijaSredstva/IzvještajIstorijaSredstva";

const SredstvoIstorija = ({ istorija }) => {
  const [selected, setSelected] = useState(null);

  const printRef = useRef();
  const onOpenModal = (record) => {
    setSelected(record);
  };

  const onCloseModal = () => {
    setSelected(false);
  };

  const handlePrint = useReactToPrint({
    contentRef: printRef,
  });

  return (
    <div className="istorija-sredstva" style={{ marginTop: 30 }}>
      <h3>Istorija radnji</h3>
      <Card>
        <List
          locale={{
            emptyText: (
              <div className="prazna-istorija" style={{ padding: "100px" }}>
                Sredstvo nema prethodnu istoriju.
              </div>
            ),
          }}
          dataSource={istorija}
          renderItem={(item) => (
            <List.Item
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <List.Item.Meta
                title={
                  <span
                    style={{
                      color:
                        item.radnja === "Otpis" ||
                        item.radnja === "Otpisano" ||
                        item.radnja === "Zamjena/Otpis"
                          ? "red"
                          : item.radnja === "Popravka" ||
                            item.radnja === "Slanje na popravku"
                          ? "orange"
                          : "green",
                    }}
                  >
                    {item.radnja === "Zamjena/Otpis" ? "Otpis" : item.radnja}
                  </span>
                }
                description={`Datum: ${formatDatum(item.datum)} | Količina: ${
                  item.kolicina || 0
                }`}
              />

              <Button
                type="primary"
                className="print-button"
                onClick={() => onOpenModal(item)}
              >
                <PrinterOutlined style={{ color: "#fff", fontSize: 16 }} />
              </Button>
            </List.Item>
          )}
        />
      </Card>

      <Modal open={selected} onCancel={onCloseModal} footer={null} width={600}>
        <div ref={printRef}>
          <IzvještajIstorijaSredstva record={selected} />
        </div>

        <div style={{ textAlign: "right", marginTop: 20 }}>
          <Button onClick={onCloseModal} style={{ marginRight: 8 }}>
            Zatvori
          </Button>
          <Button type="primary" onClick={handlePrint}>
            Štampaj
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default SredstvoIstorija;
