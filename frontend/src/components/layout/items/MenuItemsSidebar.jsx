import {
  FileTextOutlined,
  LineChartOutlined,
  HistoryOutlined,
  AppstoreOutlined,
} from "@ant-design/icons";

export const menuItemsSidebar = [
  {
    key: "statistika",
    icon: <LineChartOutlined />,
    label: "Statistika",
  },
  {
    key: "osnovna-sredstva",
    icon: <AppstoreOutlined />,
    label: "Osnovna sredstva",
  },
  { key: "zahtjevi", icon: <FileTextOutlined />, label: "Zahtjevi" },
  { key: "istorija", icon: <HistoryOutlined />, label: "Istorija" },
];
