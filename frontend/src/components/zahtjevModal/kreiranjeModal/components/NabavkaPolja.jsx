import { Form, Input } from "antd";

const NabavkaPolja = () => (
  <>
    <Form.Item
      name="naziv_novog_sredstva"
      label="Naziv novog sredstva"
      rules={[{ required: true, message: "Unesite naziv novog sredstva" }]}
    >
      <Input placeholder="Unesite naziv novog sredstva" />
    </Form.Item>

    <Form.Item
      name="vrsta_osnovnog_sredstva"
      label="Vrsta osnovnog sredstva"
      rules={[{ required: true, message: "Unesite vrstu sredstva" }]}
    >
      <Input placeholder="Unesite vrstu sredstva" />
    </Form.Item>
  </>
);

export default NabavkaPolja;
