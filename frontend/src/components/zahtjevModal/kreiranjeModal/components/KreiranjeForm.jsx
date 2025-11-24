import { Form, Input, Button } from "antd";
import BiranjeVrsteZahtjeva from "./BiranjeVrsteZahtjeva";
import NabavkaPolja from "./NabavkaPolja";
import OsnovnaSredstvaPolja from "./OsnovnaSredstvaPolja";

const KreiranjeForm = ({ form, vrsta, setVrsta, sredstva, handleMaxClick }) => {
  return (
    <>
      <BiranjeVrsteZahtjeva vrsta={vrsta} setVrsta={setVrsta} />

      {vrsta === "Nabavka" ? (
        <NabavkaPolja />
      ) : (
        <OsnovnaSredstvaPolja form={form} />
      )}

      <Form.Item
        name="kolicina"
        label="Količina"
        rules={[
          { required: true, message: "Unesite količinu" },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value) return Promise.resolve();

              if (isNaN(value) || value <= 0) {
                return Promise.reject("Količina mora biti broj");
              }

              const selectedId = getFieldValue("osnovno_sredstvo_id");
              const selected = sredstva.find((s) => s.id === selectedId);

              if (selected && value > selected.kolicina) {
                return Promise.reject(
                  `Maksimalno dostupno: ${selected.kolicina}`
                );
              }

              return Promise.resolve();
            },
          }),
        ]}
      >
        <Input
          placeholder="Unesite količinu"
          suffix={
            <Button
              className="max-količina"
              onClick={handleMaxClick}
              style={{
                display: vrsta && vrsta !== "Nabavka" ? "flex" : "none",
              }}
            >
              Max
            </Button>
          }
        />
      </Form.Item>

      <Form.Item
        name="opis"
        label="Opis"
        rules={[{ max: 200, message: "Opis ne može biti duži od 200 znakova" }]}
      >
        <Input.TextArea rows={3} placeholder="Unesite opis" />
      </Form.Item>

      <Form.Item
        name="posiljalac"
        label="Pošiljalac"
        rules={[{ required: true, message: "Unesite ime pošiljaoca" }]}
      >
        <Input placeholder="Unesite ime pošiljaoca" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          Pošalji
        </Button>
      </Form.Item>
    </>
  );
};

export default KreiranjeForm;
