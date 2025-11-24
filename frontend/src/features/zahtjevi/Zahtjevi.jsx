import "./zahtjevi.style.css";
import ZahtjeviTabela from "./components/ZahtjeviTabela";
import ZahtjeviModali from "./components/ZahtjevModali";
import { useZahtjevi } from "./hooks/UseZahtjevi";

const Zahtjevi = () => {
  const {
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
  } = useZahtjevi();

  return (
    <div className="container-zahtjevi">
      <ZahtjeviTabela
        onOpenForm={() => setOpenForm(true)}
        onDetalji={handleOpenDetalji}
        onPotvrda={handleOpenPotvrda}
      />
      <ZahtjeviModali
        openForm={openForm}
        openDetalji={openDetalji}
        openPotvrda={openPotvrda}
        zahtjev={odabraniZahtjev}
        onCloseForm={() => setOpenForm(false)}
        onCloseDetalji={() => setOpenDetalji(false)}
        onClosePotvrda={() => setOpenPotvrda(false)}
        onSubmit={handleSubmit}
        onStatusChange={handleStatus}
      />
    </div>
  );
};

export default Zahtjevi;
