import { Modal, Form } from "antd";
import { useState, useContext } from "react";
import { KlinikaContext } from "../../../context/KlinikaContext";
import KreiranjeForm from "./components/KreiranjeForm";
import "./kreiranjeModal.style.css";

const KreiranjeModal = ({ open, onClose, onSubmit }) => {
  const { sredstva, msg } = useContext(KlinikaContext);
  const [form] = Form.useForm();
  const [vrsta, setVrsta] = useState("");

  const handleFinish = async (values) => {
    try {
      await onSubmit(values);
      form.resetFields();
      setVrsta("");
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    setVrsta("");
    onClose();
  };

  const handleMaxClick = () => {
    const selectedId = form.getFieldValue("osnovno_sredstvo_id");
    const selected = sredstva.find((s) => s.id === selectedId);

    if (selected) {
      form.setFieldsValue({ kolicina: selected.kolicina.toString() });
    } else {
      msg.warning("Morate da izaberete sredstvo");
    }
  };

  return (
    <Modal
      title="Novi zahtjev"
      className="kreianje-zahtjeva-modal"
      open={open}
      onCancel={handleCancel}
      footer={null}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <KreiranjeForm
          form={form}
          vrsta={vrsta}
          setVrsta={setVrsta}
          sredstva={sredstva}
          msg={msg}
          handleMaxClick={handleMaxClick}
        />
      </Form>
    </Modal>
  );
};

export default KreiranjeModal;
