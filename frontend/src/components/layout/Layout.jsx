import { useContext, useState } from "react";
import { Layout } from "antd";
import SidebarMenu from "./components/SidebarMenu";
import HeaderLayout from "./components/HeaderLayout";
import "./layout.style.css";
import { KlinikaContext } from "../../context/KlinikaContext";

const { Content } = Layout;

const LayoutDesign = ({ ContentComponent }) => {
  const { klinika } = useContext(KlinikaContext);
  const [collapsed, setCollapsed] = useState(false);

  const path = location.pathname.split("/")[2];
  const title = path ? path.charAt(0).toUpperCase() + path.slice(1) : "";

  return (
    <Layout>
      <SidebarMenu collapsed={collapsed} />

      <Layout style={{ minHeight: "100vh" }}>
        <HeaderLayout
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          klinika={klinika}
          title={title}
        />

        <Content
          style={{
            padding: "20px",
            background: "white",
          }}
        >
          {ContentComponent}
        </Content>
      </Layout>
    </Layout>
  );
};

export default LayoutDesign;
