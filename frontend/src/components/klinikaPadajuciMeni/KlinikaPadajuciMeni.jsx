import { Dropdown, Button } from "antd";
import { DownOutlined } from "@ant-design/icons";
import { KlinikaContext } from "../../context/KlinikaContext";
import "./KlinikaPadajuciMeni.style.css";
import { useContext } from "react";

const KlinikaPadajuciMeni = () => {
  const { klinika, setKlinika, klinike } = useContext(KlinikaContext);

  const handleSelect = (k) => {
    setKlinika({ id: k.skladiste_grupa, naziv: k.skladiste_grupa_naziv });
  };

  const items = klinike.map((k) => ({
    key: k.skladiste_grupa,
    label: (
      <div
        className={`klinika-item ${
          klinika?.id === k.skladiste_grupa ? "active" : ""
        }`}
      >
        <p> {k.skladiste_grupa_naziv}</p>
      </div>
    ),
    onClick: () => handleSelect(k),
  }));

  return (
    <Dropdown menu={{ items }} trigger={["click"]}>
      <Button style={{ width: 400, fontSize: "12px" }}>
        {klinika?.naziv || "Izaberi kliniku"}
      </Button>
    </Dropdown>
  );
};

export default KlinikaPadajuciMeni;
