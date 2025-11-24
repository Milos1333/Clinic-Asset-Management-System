import {
  DashboardOutlined,
  PieChartOutlined,
  DollarCircleOutlined,
  ShoppingCartOutlined,
  BoxPlotOutlined,
} from "@ant-design/icons";

export const menuItemsStatistika = [
  {
    key: "amortizovana",
    icon: <DollarCircleOutlined />,
    label: "Najveća amortizovana vrijednost",
  },
  {
    key: "nabavna",
    icon: <ShoppingCartOutlined />,
    label: "Najveća nabavna vrijednost",
  },
  {
    key: "istorija",
    icon: <DashboardOutlined />,
    label: "Ukupan broj istorija",
  },
  {
    key: "dostupnost_sredstava",
    icon: <PieChartOutlined />,
    label: "Dostupnost sredstava",
  },
  {
    key: "kolicina",
    icon: <BoxPlotOutlined />,
    label: "Najveća količina sredstva",
  },
];
