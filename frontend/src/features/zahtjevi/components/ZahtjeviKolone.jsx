import {
  CloseCircleOutlined,
  FilterFilled,
  PrinterOutlined,
} from "@ant-design/icons";
import FilterZaKolone from "../../../components/filterZaKolone/FilterZaKolone";
import "../styles/zahtjeviKolone.style.css";
import { Button } from "antd";
import { formatDatum } from "../../../utils/formaDatum";

export const zahtjeviKolone = (
  handleOpenDetalji,
  handleOpenPotvrda,
  zahtjevi
) => [
  {
    title: "RB",
    key: "redniBroj",
    render: (_, __, rowIndex) => (
      <span style={{ color: "blue" }}>{rowIndex + 1}</span>
    ),
    width: 40,
  },

  {
    title: "ID",
    dataIndex: "id",
    width: 60,
    sorter: (a, b) => a.id - b.id,
  },

  {
    title: "Naziv sredstva",
    dataIndex: "naziv_sredstva",
    key: "naziv_sredstva",
    ...FilterZaKolone({
      placeholder: "Pretraži naziv",
      dataIndex: "naziv_sredstva",
    }),
    width: 200,
  },

  {
    title: "Vrsta",
    dataIndex: "vrsta_osnovnog_sredstva",
    key: "vrsta_osnovnog_sredstva",
    ...FilterZaKolone({
      options: Array.from(
        new Set(
          zahtjevi?.map((item) => item?.vrsta_osnovnog_sredstva || "Nepoznato")
        )
      ),
      icon: FilterFilled,
      allowReset: true,
    }),
    onFilter: (value, record) =>
      (record.vrsta_osnovnog_sredstva || "Nepoznato") === value,
    render: (text) => text || "Nepoznato",
    width: 300,
  },

  {
    title: "Vrsta zahtjeva",
    dataIndex: "vrsta_zahtjeva",
    key: "vrsta_zahtjeva",
    ...FilterZaKolone({
      options: Array.from(
        new Set(zahtjevi?.map((item) => item?.vrsta_zahtjeva || "Nepoznato"))
      ),
      icon: FilterFilled,
      allowReset: true,
    }),
    onFilter: (value, record) =>
      (record?.vrsta_zahtjeva || "Nepoznato") === value,
    render: (text) => {
      if (!text) return "Nepoznato";
      if (text === "Zamjena") return "Otpis";
      return text;
    },
    width: 130,
  },

  {
    title: "Količina",
    dataIndex: "kolicina",
    key: "kolicina",
    sorter: (a, b) => a.kolicina - b.kolicina,
    width: 100,
  },

  {
    title: "Vrijeme",
    dataIndex: "vrijeme",
    key: "vrijeme",
    render: (text) => formatDatum(text),
    sorter: (a, b) => new Date(a.vrijeme) - new Date(b.vrijeme),
    width: 180,
  },

  {
    title: "Pošiljalac",
    dataIndex: "posiljalac",
    key: "posiljalac",
    ...FilterZaKolone({
      placeholder: "Pretraži naziv",
      dataIndex: "posiljalac",
    }),
  },

  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    width: 200,
    ...FilterZaKolone({
      options: Array.from(
        new Set(zahtjevi?.map((item) => item?.status || "Nepoznato"))
      ),
      icon: FilterFilled,
      allowReset: true,
    }),
    onFilter: (value, record) => record.status === value,
    render: (text) => {
      let color = "gray";
      if (text === "Prihvaćeno") color = "green";
      else if (text === "Odbijeno") color = "red";
      else if (text === "Na čekanju") color = "orange";
      return <span style={{ color, fontWeight: "bold" }}>{text}</span>;
    },
  },

  {
    title: "Upravljanje/Štampanje",
    key: "akcije",
    width: 180,
    render: (_, record) => {
      return (
        <div className="zahtjevi-button">
          {record.status === "Na čekanju" && (
            <Button
              className="otvaranje-zahtjeva-btn"
              variant="solid"
              onClick={() => handleOpenDetalji(record)}
            >
              Otvori
            </Button>
          )}
          {record.status === "Prihvaćeno" && (
            <Button
              type="primary"
              className="štampanje-button"
              onClick={() => handleOpenPotvrda(record)}
            >
              <PrinterOutlined style={{ color: "#fff" }} />
            </Button>
          )}
          {record.status === "Odbijeno" && (
            <CloseCircleOutlined style={{ color: "red" }} />
          )}
        </div>
      );
    },
  },
];
