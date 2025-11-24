import { Form, Select, Input } from "antd";
import { useContext } from "react";
import { KlinikaContext } from "../../../../context/KlinikaContext";
const { Option } = Select;

// Komponenta koja prikazuje polja za odabir osnovnog sredstva u formi zahtjeva
const OsnovnaSredstvaPolja = ({ form }) => {
  const { sredstva } = useContext(KlinikaContext);

  const sredstvaDostupna = sredstva.filter((s) => s.kolicina > 0);

  return (
    <>
      {/* Polje za odabir osnovnog sredstva iz liste dostupnih sredstava */}
      <Form.Item
        name="osnovno_sredstvo_id"
        label="Sredstvo"
        rules={[{ required: true, message: "Izaberite sredstvo" }]}
      >
        <Select
          placeholder="Izaberite sredstvo"
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          onChange={(id) => {
            const odabrano = sredstvaDostupna.find((s) => s.id === id);
            form.setFieldsValue({
              vrsta_osnovnog_sredstva: odabrano?.vrsta_osnovnog_sredstva || "",
            });
          }}
        >
          {sredstvaDostupna.map((s) => (
            <Option
              key={s.id}
              value={s.id}
              label={`${s.naziv} (ID: ${s.id}, Količina: ${s.kolicina})`}
            >
              {`${s.naziv} (ID: ${s.id}, Količina: ${s.kolicina})`}
            </Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        name="vrsta_osnovnog_sredstva"
        label="Vrsta osnovnog sredstva"
        rules={[{ required: true, message: "Unesite vrstu sredstva" }]}
      >
        <Input placeholder="Vrsta osnovnog sredstva" readOnly />
      </Form.Item>
    </>
  );
};

export default OsnovnaSredstvaPolja;
