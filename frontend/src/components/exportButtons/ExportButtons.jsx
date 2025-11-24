import { Button, Space } from "antd";
import { FileExcelOutlined, FileTextOutlined } from "@ant-design/icons";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useContext } from "react";
import { KlinikaContext } from "../../context/KlinikaContext";

const ExportButtons = ({ data }) => {
  const { msg } = useContext(KlinikaContext);

  const exportToExcel = () => {
    if (!data || data.length === 0) return;

    const mappedData = data.map((item) => ({
      ID: item.id,
      Naziv: item.naziv,
      "Skladište grupa": item.skladiste_grupa_naziv || item.skladiste_grupa,
      Količina: item.kolicina_na_popravci + item.kolicina,
      Vrsta: item.vrsta_osnovnog_sredstva,
      "Nabavna vrijednost": item.nabavna_vrijednost,
      "Amortizovana vrijednost": item.amortizovana_vrijednost,
      Status: item.status,
      "Vrijeme dodavanja": item.vrijeme_dodavanja,
      "Na popravci": item.kolicina_na_popravci,
      Otpisano: item.kolicina_otpisano,
      Aktivno: item.kolicina,
    }));

    const worksheet = XLSX.utils.json_to_sheet(mappedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Osnovna sredstva");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "osnovna_sredstva.xlsx");

    msg.success("Excel fajl je uspješno eksportovan!");
  };

  const exportToXML = () => {
    if (!data || data.length === 0) return;

    let xml = '<?xml version="1.0" encoding="UTF-8"?><osnovna_sredstva>';
    data.forEach((item) => {
      xml += `<sredstvo>
        <id>${item.id}</id>
        <naziv>${item.naziv}</naziv>
        <skladiste_grupa>${item.skladiste_grupa}</skladiste_grupa>
        <kolicina>${item.kolicina_na_popravci + item.kolicina}</kolicina>
        <vrsta>${item.vrsta_osnovnog_sredstva}</vrsta>
        <nabavna_vrijednost>${item.nabavna_vrijednost}</nabavna_vrijednost>
        <amortizovana_vrijednost>${
          item.amortizovana_vrijednost
        }</amortizovana_vrijednost>
        <status>${item.status}</status>
        <vrijeme_dodavanja>${item.vrijeme_dodavanja}</vrijeme_dodavanja>
        <kolicina_na_popravci>${
          item.kolicina_na_popravci
        }</kolicina_na_popravci>
        <kolicina_otpisano>${item.kolicina_otpisano}</kolicina_otpisano>
        <aktivno>${item.kolicina}</aktivno>
      </sredstvo>`;
    });
    xml += "</osnovna_sredstva>";

    const blob = new Blob([xml], { type: "application/xml" });
    saveAs(blob, "osnovna_sredstva.xml");

    msg.success("XML fajl je uspješno eksportovan!");
  };

  return (
    <Space>
      <Button
        className="excel-button"
        type="primary"
        icon={<FileExcelOutlined />}
        onClick={exportToExcel}
      >
        Export u Excel
      </Button>

      <Button
        type="default"
        className="xml-button"
        icon={<FileTextOutlined />}
        onClick={exportToXML}
      >
        Export u XML
      </Button>
    </Space>
  );
};

export default ExportButtons;
