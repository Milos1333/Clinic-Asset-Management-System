import { Input, Button } from "antd";

const formFields = ({ vrsta, sredstva, handleMaxClick }) => [
  {
    name: "kolicina",
    label: "Količina",
    rules: [
      { required: true, message: "Unesite količinu" },
      ({ getFieldValue }) => ({
        validator(_, value) {
          if (!value) return Promise.resolve();
          if (isNaN(value) || value <= 0)
            return Promise.reject("Količina mora biti broj");

          const selectedId = getFieldValue("osnovno_sredstvo_id");
          const selected = sredstva.find((s) => s.id === selectedId);
          if (selected && value > selected.kolicina) {
            return Promise.reject(`Maksimalno dostupno: ${selected.kolicina}`);
          }
          return Promise.resolve();
        },
      }),
    ],
    render: () => (
      <Input
        placeholder="Unesite količinu"
        suffix={
          <Button
            className="max-količina"
            onClick={handleMaxClick}
            style={{ display: vrsta && vrsta !== "Nabavka" ? "flex" : "none" }}
          >
            Max
          </Button>
        }
      />
    ),
  },
  {
    name: "opis",
    label: "Opis",
    rules: [{ max: 200, message: "Opis ne može biti duži od 200 znakova" }],
    render: () => <Input.TextArea rows={3} placeholder="Unesite opis" />,
  },
  {
    name: "posiljalac",
    label: "Pošiljalac",
    rules: [{ required: true, message: "Unesite ime pošiljaoca" }],
    render: () => <Input placeholder="Unesite ime pošiljaoca" />,
  },
];

export default formFields;
