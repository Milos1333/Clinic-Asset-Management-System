import { useContext, useState, useEffect } from "react";
import { Modal, Descriptions } from "antd";
import { formatDatum } from "../../../utils/formaDatum";
import { KlinikaContext } from "../../../context/KlinikaContext";
import { azurirajZahtjev } from "../../../core/zahtjeviApi";
import ActionButtons from "./components/ActionButtons";
import "./detaljiModal.style.css";
import Kolicina from "./components/Kolicina";

const DetaljiModal = ({ open, onClose, zahtjev, onStatusChange }) => {
  const { msg, setZahtjevi, sredstva } = useContext(KlinikaContext);
  const [editedFields, setEditedFields] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleEnter = async (e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      if (isEditing && !isSaveDisabled()) await handleSave();
      else if (!isEditing) {
        await onStatusChange(zahtjev.id, "Prihvaćeno");
        msg.success("Zahtjev je prihvaćen");
        onClose();
      }
    };
    window.addEventListener("keydown", handleEnter);
    return () => window.removeEventListener("keydown", handleEnter);
  }, [open, isEditing, editedFields, zahtjev]);

  if (!zahtjev) return null;

  const maxKolicina =
    sredstva.find((s) => s.id === zahtjev.osnovno_sredstvo_id)?.kolicina || 0;

  const polja = {
    "ID Sredstva": "osnovno_sredstvo_id",
    "Vrsta zahtjeva": "vrsta_zahtjeva",
    "Naziv sredstva": "naziv_sredstva",
    "Vrsta sredstva": "vrsta_osnovnog_sredstva",
    Količina: "kolicina",
    Opis: "opis",
    Pošiljalac: "posiljalac",
    Vrijeme: "vrijeme",
  };

  const editableFields =
    zahtjev.vrsta_zahtjeva === "Nabavka"
      ? [
          "naziv_sredstva",
          "vrsta_osnovnog_sredstva",
          "kolicina",
          "opis",
          "posiljalac",
        ]
      : ["kolicina", "opis", "posiljalac"];

  const isSaveDisabled = () =>
    editableFields.some((key) => {
      const value = editedFields[key] ?? zahtjev[key];
      return value === "" || value === undefined || value === null;
    });

  const handleChange = (key, value) => {
    if (key === "kolicina" && zahtjev.vrsta_zahtjeva !== "Nabavka") {
      if (value === "") {
        setEditedFields((prev) => ({ ...prev, [key]: "" }));
      }

      const broj = Number(value);

      if (isNaN(broj)) return;

      if (broj >= 1 && broj <= maxKolicina) {
        setEditedFields((prev) => ({ ...prev, [key]: value }));
      }
      return;
    }

    if (value.length <= 200) {
      setEditedFields((prev) => ({ ...prev, [key]: value }));
    }
  };

  const handleSave = async () => {
    if (!Object.keys(editedFields).length) {
      msg.info("Nema izmjena za čuvanje");
      setIsEditing(false);
      return;
    }

    const updated = await azurirajZahtjev(zahtjev.id, editedFields);
    setZahtjevi((prev) => prev.map((z) => (z.id === zahtjev.id ? updated : z)));
    Object.assign(zahtjev, editedFields);
    msg.success("Zahtjev je uređen");
    setIsEditing(false);
    setEditedFields({});
  };

  return (
    <Modal
      className="zahtjev-modal-detalji"
      title={`Detalji zahtjeva #${zahtjev.id}`}
      open={open}
      onCancel={onClose}
      width={700}
      footer={
        <ActionButtons
          isEditing={isEditing}
          onEdit={() => setIsEditing(true)}
          onAccept={async () => {
            await onStatusChange(zahtjev.id, "Prihvaćeno");
            msg.success("Zahtjev je prihvaćen!");
            onClose();
          }}
          onReject={async () => {
            await onStatusChange(zahtjev.id, "Odbijeno");
            msg.success("Zahtjev je odbаčen!");
            onClose();
          }}
          onSave={handleSave}
          onDiscard={() => {
            setIsEditing(false);
            setEditedFields({});
            msg.success("Izmjena je odbačena!");
          }}
          isSaveDisabled={isSaveDisabled()}
        />
      }
    >
      <Descriptions column={1} bordered size="small">
        {Object.entries(polja).map(([label, key]) => (
          <Descriptions.Item key={key} label={label}>
            {isEditing && editableFields.includes(key) ? (
              <Kolicina
                value={editedFields[key] ?? zahtjev[key]}
                onChange={(val) => handleChange(key, val)}
                maxKolicina={maxKolicina}
                isKolicina={
                  key === "kolicina" && zahtjev.vrsta_zahtjeva !== "Nabavka"
                }
              />
            ) : (
              <div
                style={{
                  paddingLeft: 10,
                  color:
                    isEditing && !editableFields.includes(key)
                      ? "red"
                      : "inherit",
                }}
              >
                {key === "vrijeme"
                  ? formatDatum(zahtjev[key])
                  : zahtjev[key] || "-"}
              </div>
            )}
          </Descriptions.Item>
        ))}
      </Descriptions>
    </Modal>
  );
};

export default DetaljiModal;
