import KreiranjeModal from "../../../components/zahtjevModal/kreiranjeModal/KreiranjeModal";
import DetaljiModal from "../../../components/zahtjevModal/detaljiModal/DetaljiModal";
import PotvrdaModal from "../../../components/zahtjevModal/potvrdaModal/potvrdaModal";

const ZahtjeviModali = ({
  openForm,
  openDetalji,
  openPotvrda,
  zahtjev,
  onCloseForm,
  onCloseDetalji,
  onClosePotvrda,
  onSubmit,
  onStatusChange,
}) => (
  <>
    <KreiranjeModal open={openForm} onClose={onCloseForm} onSubmit={onSubmit} />

    {openDetalji && (
      <DetaljiModal
        open={openDetalji}
        onClose={onCloseDetalji}
        zahtjev={zahtjev}
        onStatusChange={onStatusChange}
      />
    )}

    <PotvrdaModal
      open={openPotvrda}
      onClose={onClosePotvrda}
      zahtjev={zahtjev}
    />
  </>
);

export default ZahtjeviModali;
