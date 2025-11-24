import { createContext, useState, useEffect } from "react";
import { message } from "antd";
import { getSkladistaGrupe } from "../core/klinikeApi";
import { getZahtjeviPoGrupi } from "../core/zahtjeviApi";
import { getOsnovnaSredstvaPoGrupi } from "../core/sredstvaApi";
import { getIstorijaPoKlinici } from "../core/istorijaApi";
import { getTopAmortizovanaVrijednost } from "../core/statistikaApi";

export const KlinikaContext = createContext();

export const KlinikaProvider = ({ children }) => {
  const [klinika, setKlinika] = useState(null);
  const [klinike, setKlinike] = useState([]);
  const [zahtjevi, setZahtjevi] = useState([]);
  const [sredstva, setSredstva] = useState([]);
  const [istorija, setIstorija] = useState([]);
  const [topAmortizovana, setTopAmortizovana] = useState([]);

  const [msg, contextHolder] = message.useMessage();

  const fetchData = async (
    apiFunc,
    setStateFunc,
    errorMessage = "Greška pri učitavanju"
  ) => {
    if (!klinika) return;
    try {
      const data = await apiFunc(klinika.id);
      setStateFunc(data);
    } catch (err) {
      console.error(err);
      msg.error(errorMessage);
    }
  };

  useEffect(() => {
    if (!klinika) return;

    fetchData(
      getOsnovnaSredstvaPoGrupi,
      setSredstva,
      "Greška pri učitavanju sredstava"
    );
    fetchData(
      getZahtjeviPoGrupi,
      setZahtjevi,
      "Greška pri učitavanju zahtjeva"
    );
    fetchData(
      getIstorijaPoKlinici,
      setIstorija,
      "Greška pri učitavanju istorije"
    );
    fetchData(
      getTopAmortizovanaVrijednost,
      setTopAmortizovana,
      "Greška pri učitavanju top amortizovane vrijednosti"
    );
  }, [klinika]);

  useEffect(() => {
    getSkladistaGrupe()
      .then(setKlinike)
      .catch((err) => console.error("Greška pri učitavanju klinika:", err));
  }, []);

  useEffect(() => {
    const savedKlinika = localStorage.getItem("klinika");
    if (savedKlinika) setKlinika(JSON.parse(savedKlinika));
  }, []);

  useEffect(() => {
    if (klinika) localStorage.setItem("klinika", JSON.stringify(klinika));
  }, [klinika]);

  return (
    <KlinikaContext.Provider
      value={{
        klinika,
        setKlinika,
        msg,
        klinike,
        zahtjevi,
        sredstva,
        istorija,
        topAmortizovana,

        fetchData,
        setZahtjevi,
        setIstorija,
        setSredstva,
        setTopAmortizovana,
      }}
    >
      {contextHolder}
      {children}
    </KlinikaContext.Provider>
  );
};
