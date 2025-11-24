import { useState, useContext } from "react";
import { KlinikaContext } from "../../../context/KlinikaContext";
import {
  kreirajZahtjev,
  promijeniStatusZahtjeva,
} from "../../../core/zahtjeviApi";
import { useLocation, useNavigate } from "react-router-dom";
import { clearAllCache } from "../../../loaders/statistikaLoaders";

export const useZahtjevi = () => {
  const { sredstva, msg, klinika, setZahtjevi, setSredstva, setIstorija } =
    useContext(KlinikaContext);

  const [openForm, setOpenForm] = useState(false);
  const [openDetalji, setOpenDetalji] = useState(false);
  const [openPotvrda, setOpenPotvrda] = useState(false);
  const [odabraniZahtjev, setOdabraniZahtjev] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const handleOpenDetalji = (zahtjev) => {
    setOdabraniZahtjev(zahtjev);
    setOpenDetalji(true);
  };

  const handleOpenPotvrda = (zahtjev) => {
    setOdabraniZahtjev(zahtjev);
    setOpenPotvrda(true);
    navigate(`${location.pathname}?id=${zahtjev.id}`);
  };

  const handleStatus = async (id, status) => {
    try {
      const response = await promijeniStatusZahtjeva(id, status);

      const novo = { ...response.novoSredstvo };

      if (status === "Odbijeno") {
        setZahtjevi((prev) =>
          prev.map((z) => (z.id === id ? { ...z, status } : z))
        );
        return;
      }
      setZahtjevi((prev) =>
        prev.map((z) => (z.id === id ? { ...z, status } : z))
      );

      setSredstva((prev) => [novo, ...prev.filter((s) => s.id !== novo.id)]);

      const noviZapis = {
        sredstvo_id: novo.id,
        radnja: novo.vrsta_zahtjeva,
        stari_status: novo.stari_status,
        novi_status: novo.status,
        datum: new Date(),
        komentar: novo.naziv || "",
        skladiste_grupa: novo.skladiste_grupa,
        kolicina: novo.poslata_kolicina,
        posiljalac: novo.posiljalac,
      };

      setIstorija((prev) => [noviZapis, ...prev]);
      clearAllCache();
    } catch (error) {
      console.error(error);
      msg.error("Greška pri promjeni statusa zahtjeva");
    }
  };

  const handleSubmit = async (values) => {
    try {
      let nazivSredstva = "";

      if (values.vrsta_zahtjeva === "Nabavka") {
        nazivSredstva = values.naziv_novog_sredstva;
      } else {
        const odabrano = sredstva.find(
          (s) => s.id === values.osnovno_sredstvo_id
        );
        nazivSredstva = odabrano?.naziv || "";
      }

      const obj = {
        osnovno_sredstvo_id: values.osnovno_sredstvo_id,
        naziv_sredstva: nazivSredstva,
        vrsta_osnovnog_sredstva: values.vrsta_osnovnog_sredstva || null,
        vrsta_zahtjeva: values.vrsta_zahtjeva,
        kolicina: values.kolicina,
        opis: values.opis || "Nema opisa",
        posiljalac: values.posiljalac,
        naziv_klinike: klinika?.naziv,
        skladiste_grupa: klinika?.id,
        nabavna_vrijednost: 0,
        amortizovana_vrijednost: 0,
      };

      const noviZahtjev = await kreirajZahtjev(obj);

      setZahtjevi((prev) => [noviZahtjev, ...prev]);

      msg.success("Zahtjev uspješno kreiran!");
      setOpenForm(false);
    } catch (err) {
      console.error(err);
      msg.error("Greška pri kreiranju zahtjeva");
    }
  };

  return {
    odabraniZahtjev,
    openForm,
    openDetalji,
    openPotvrda,
    setOpenForm,
    setOpenDetalji,
    setOpenPotvrda,
    handleOpenDetalji,
    handleOpenPotvrda,
    handleStatus,
    handleSubmit,
  };
};
