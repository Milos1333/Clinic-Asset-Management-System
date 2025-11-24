import { Form, Select } from "antd";
const { Option } = Select;

const BiranjeVrsteZahtjeva = ({ setVrsta }) => (
  <Form.Item
    name="vrsta_zahtjeva"
    label="Vrsta zahtjeva"
    rules={[{ required: true, message: "Izaberite vrstu zahtjeva" }]}
  >
    <Select
      placeholder="Izaberite vrstu zahtjeva"
      onChange={(value) => setVrsta(value)}
    >
      <Option value="Popravka">Popravka</Option>
      <Option value="Otpis">Otpis</Option>
      <Option value="Nabavka">Nabavka novog sredstva</Option>
      <Option value="Održavanje">Održavanje</Option>
    </Select>
  </Form.Item>
);

export default BiranjeVrsteZahtjeva;
