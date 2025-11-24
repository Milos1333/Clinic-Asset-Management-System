import { Button, Layout } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";

const { Header } = Layout;

const HeaderLayout = ({ collapsed, setCollapsed, klinika, title }) => {
  return (
    <Header className="header-layout">
      <Button
        type="text"
        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        onClick={() => setCollapsed(!collapsed)}
        style={{ fontSize: "16px", width: 64, height: 64 }}
      />

      <p>
        🏥 Klinika: <span>{klinika?.naziv}</span>
      </p>

      <h4
        style={{
          flex: "1",
          textAlign: "right",
          paddingRight: "50px",
        }}
      >
        {title}
      </h4>
    </Header>
  );
};

export default HeaderLayout;
