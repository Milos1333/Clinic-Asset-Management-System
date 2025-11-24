import { Input } from "antd";

const Kolicina = ({ value, onChange, maxKolicina, isKolicina }) => {
  return (
    <>
      <Input value={value} onChange={(e) => onChange(e.target.value)} />
      {isKolicina && (
        <div className="error-edit">
          Maksimalno dostupno: <b>{maxKolicina}</b>
        </div>
      )}
    </>
  );
};

export default Kolicina;
