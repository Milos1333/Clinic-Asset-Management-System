import { Row, Col, Select, InputNumber, Button } from "antd";
const { Option } = Select;

const SredstvoAkcije = ({
  izabranaRadnja,
  setIzabranaRadnja,
  izabranaKolicina,
  setIzabranaKolicina,
  handlePotvrdi,
  selectedSredstvo,
}) => {
  const opcijeRadnje = () => {
    const { kolicina = 0, kolicina_na_popravci = 0 } = selectedSredstvo || {};
    const options = [];

    if (kolicina > 0 || kolicina_na_popravci > 0) {
      options.push({ value: "otpis", label: "Otpis sredstva" });
    }

    if (kolicina > 0) {
      options.push({ value: "popravka", label: "Slanje na popravku" });
    }

    if (kolicina_na_popravci > 0) {
      options.push({ value: "vracanje", label: "Vraćanje sa popravke" });
    }

    return options;
  };

  const maxKolicina = () => {
    if (!selectedSredstvo || !izabranaRadnja) return 0;

    switch (izabranaRadnja) {
      case "popravka":
        return selectedSredstvo.kolicina || 0;
      case "vracanje":
        return selectedSredstvo.kolicina_na_popravci || 0;
      case "otpis":
        return (
          (selectedSredstvo.kolicina || 0) +
          (selectedSredstvo.kolicina_na_popravci || 0)
        );
      default:
        return 0;
    }
  };

  const maxKolicinaZaOtpis = () => {
    if (!selectedSredstvo) return 0;

    if (izabranaRadnja === "otpis") {
      const { kolicina = 0, kolicina_na_popravci = 0 } = selectedSredstvo;
      if (kolicina > 0 && kolicina_na_popravci > 0) {
        return kolicina;
      }
      if (kolicina > 0) return kolicina;
      return kolicina_na_popravci;
    }

    return maxKolicina();
  };

  return (
    <>
      <div className="akcije-nad-sredstvom">
        <Row gutter={10} align="middle">
          <Col>
            <Select
              style={{ width: 200 }}
              placeholder="Odaberi radnju"
              value={izabranaRadnja}
              onChange={(val) => {
                setIzabranaRadnja(val);
                setIzabranaKolicina(0);
              }}
            >
              {opcijeRadnje().map((opcija) => (
                <Option key={opcija.value} value={opcija.value}>
                  {opcija.label}
                </Option>
              ))}
            </Select>
          </Col>

          <Col>
            <div className="kolicina-povecavanje-smanjivanje">
              <Button
                disabled={!izabranaRadnja}
                onClick={() =>
                  setIzabranaKolicina((prev) => (prev <= 0 ? 0 : prev - 1))
                }
              >
                -
              </Button>
              <InputNumber
                min={1}
                max={maxKolicina()}
                value={izabranaKolicina}
                onChange={(value) => setIzabranaKolicina(value)}
                style={{
                  width: 60,
                  margin: "0 5px",
                }}
                disabled={!izabranaRadnja}
              />
              <Button
                disabled={!izabranaRadnja}
                onClick={() =>
                  setIzabranaKolicina((prev) =>
                    Math.min(maxKolicina(), prev + 1)
                  )
                }
              >
                +
              </Button>
              <Button
                className="max-količina-sredstva"
                onClick={() => setIzabranaKolicina(maxKolicinaZaOtpis())}
                disabled={!izabranaRadnja}
                style={{ marginLeft: 5 }}
              >
                Max
              </Button>
            </div>
          </Col>
        </Row>
      </div>

      <Button
        color="cyan"
        variant="solid"
        className="potvrdi-akciju-btn"
        disabled={!izabranaRadnja || izabranaKolicina <= 0}
        onClick={handlePotvrdi}
        style={{ marginTop: 10 }}
      >
        Potvrdi
      </Button>
    </>
  );
};

export default SredstvoAkcije;
