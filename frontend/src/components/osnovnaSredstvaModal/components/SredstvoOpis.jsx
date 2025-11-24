import { Descriptions } from "antd";

const SredstvoOpis = ({ sredstvo, prikazStatusa, prikazBoje }) => (
  <Descriptions column={1}>
    <Descriptions.Item label="Status">
      <span style={{ color: prikazBoje(), fontWeight: "bold" }}>
        {prikazStatusa()}
      </span>
    </Descriptions.Item>
    <Descriptions.Item label="Vrsta">
      {sredstvo.vrsta_osnovnog_sredstva}
    </Descriptions.Item>
    <Descriptions.Item label="Aktivno">{sredstvo.kolicina}</Descriptions.Item>
    {sredstvo.kolicina_na_popravci > 0 && (
      <Descriptions.Item label="Na popravci">
        {sredstvo.kolicina_na_popravci}
      </Descriptions.Item>
    )}
    {sredstvo.kolicina_otpisano > 0 && (
      <Descriptions.Item label="Otpisano">
        {sredstvo.kolicina_otpisano}
      </Descriptions.Item>
    )}
  </Descriptions>
);

export default SredstvoOpis;
