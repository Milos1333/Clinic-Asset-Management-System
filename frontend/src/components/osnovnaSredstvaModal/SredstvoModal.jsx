import { useContext, useState, useEffect } from "react";
import { Modal } from "antd";
import { KlinikaContext } from "../../context/KlinikaContext";
import {
  getIstorijaPoSredstvu,
  promijeniStatusSredstva,
} from "../../core/sredstvaApi";
import SredstvoOpis from "./components/SredstvoOpis";
import SredstvoAkcije from "./components/SredstvoAkcije";
import SredstvoIstorija from "./components/SredstvoIstorija";
import "./sredstvoModal.style.css";

import { getBojaStatusa, getStatusSredstva } from "../../utils/statusSredstva";
import { clearAllCache } from "../../loaders/statistikaLoaders";

const SredstvoModal = ({ visible, onCancel, selectedSredstvo }) => {
  const [izabranaKategorija, setIzabranaKategorija] = useState("aktivno");
  const [izabranaRadnja, setIzabranaRadnja] = useState(null);
  const [izabranaKolicina, setIzabranaKolicina] = useState(0);
  const [istorijaPoSredstvu, setIstorijaPoSredstvu] = useState([]);
  const { msg, setSredstva, setIstorija } = useContext(KlinikaContext);

  useEffect(() => {
    if (selectedSredstvo?.id) {
      getIstorijaPoSredstvu(selectedSredstvo.id)
        .then(setIstorijaPoSredstvu)
        .catch(console.error);
    }
    setIzabranaRadnja(null);
    setIzabranaKolicina(0);
    setIzabranaKategorija("aktivno");
  }, [selectedSredstvo]);

  const maxKolicina = () => {
    if (izabranaKategorija === "aktivno") return selectedSredstvo.kolicina;
    if (izabranaKategorija === "naPopravci")
      return selectedSredstvo.kolicina_na_popravci || 0;
    return 0;
  };

  const handlePotvrdi = async () => {
    if (!izabranaRadnja || izabranaKolicina <= 0) return;
    try {
      const updatedSredstvo = await promijeniStatusSredstva(
        selectedSredstvo.id,
        izabranaRadnja,
        izabranaKolicina
      );

      let stariStatus;
      if (izabranaRadnja === "vracanje") {
        stariStatus = "Na popravci";
      } else if (izabranaRadnja === "popravka") {
        stariStatus = "Aktivno";
      } else {
        if (
          (selectedSredstvo.kolicina || 0) === 0 &&
          (selectedSredstvo.kolicina_na_popravci || 0) === 0
        ) {
          stariStatus = "Otpisano";
        } else if (
          selectedSredstvo.kolicina_na_popravci > 0 &&
          selectedSredstvo.kolicina === 0
        ) {
          stariStatus = "Na popravci";
        } else {
          stariStatus = "Aktivno";
        }
      }

      let radnjaZaIstoriju =
        izabranaRadnja === "popravka"
          ? "Slanje na popravku"
          : izabranaRadnja === "vracanje"
          ? "Vraćanje sa popravke"
          : "Otpis";

      const noviZapis = {
        sredstvo_id: updatedSredstvo.id,
        radnja: radnjaZaIstoriju,
        stari_status: stariStatus,
        novi_status: updatedSredstvo.status,
        datum: new Date(),
        komentar: updatedSredstvo.naziv,
        skladiste_grupa: updatedSredstvo.skladiste_grupa,
        kolicina: izabranaKolicina,
      };

      setSredstva((prev) => [
        updatedSredstvo,
        ...prev.filter((s) => s.id !== updatedSredstvo.id),
      ]);

      setIstorija((prev) => [noviZapis, ...prev]);
      setIstorijaPoSredstvu((prev) => [noviZapis, ...prev]);

      onCancel();
      setIzabranaRadnja(null);
      setIzabranaKolicina(0);
      clearAllCache();

      msg.success("Količina je uspješno ažurirana");
    } catch (err) {
      console.error(err);
      msg.error("Greška pri ažuriranju količine");
    }
  };

  return (
    <Modal
      className="modal-sredstvo"
      title={`${selectedSredstvo?.naziv} (ID: ${selectedSredstvo?.id})`}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={520}
    >
      {selectedSredstvo && (
        <>
          <SredstvoOpis
            sredstvo={selectedSredstvo}
            prikazStatusa={() => getStatusSredstva(selectedSredstvo)}
            prikazBoje={() => getBojaStatusa(selectedSredstvo)}
          />

          {(selectedSredstvo.kolicina > 0 ||
            selectedSredstvo.kolicina_na_popravci > 0) && (
            <SredstvoAkcije
              izabranaKategorija={izabranaKategorija}
              setIzabranaKategorija={setIzabranaKategorija}
              izabranaRadnja={izabranaRadnja}
              setIzabranaRadnja={setIzabranaRadnja}
              izabranaKolicina={izabranaKolicina}
              setIzabranaKolicina={setIzabranaKolicina}
              maxKolicina={maxKolicina}
              handlePotvrdi={handlePotvrdi}
              statusSredstva={getStatusSredstva(selectedSredstvo)}
              selectedSredstvo={selectedSredstvo}
            />
          )}

          <SredstvoIstorija istorija={istorijaPoSredstvu} />
        </>
      )}
    </Modal>
  );
};

export default SredstvoModal;
