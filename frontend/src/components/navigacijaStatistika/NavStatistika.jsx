import { Menu } from "antd";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { menuItemsStatistika } from "./itemsStatistika/menuItemsStatistika ";

const NavigacijeStatistika = ({ grupaId }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const last = location.pathname.split("/").pop();
    setCurrent(last === "statistika" ? "amortizovana" : last);
  }, [location.pathname]);

  const handleClick = (e) => {
    setCurrent(e.key);
    navigate(`/${grupaId}/statistika/${e.key}`);
  };

  return (
    <Menu
      onClick={handleClick}
      selectedKeys={[current]}
      mode="horizontal"
      items={menuItemsStatistika}
    />
  );
};

export default NavigacijeStatistika;
