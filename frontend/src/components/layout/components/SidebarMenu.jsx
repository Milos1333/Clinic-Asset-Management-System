import { Tooltip, Menu, Layout, Button } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { menuItemsSidebar } from "../items/MenuItemsSidebar";
import { PoweroffOutlined } from "@ant-design/icons";

const { Sider } = Layout;

const SidebarMenu = ({ collapsed }) => {
  const navigate = useNavigate();
  const { grupaId } = useParams();

  return (
    <Sider collapsible collapsed={collapsed}>
      <div className="header-icon-sidebar" onClick={() => navigate(`/`)}>
        {collapsed ? (
          <Tooltip title="Klinički Centar Paprikovac" placement="right">
            <img
              src="/logo-klinike.png"
              width="25px"
              alt="logo"
              style={{ cursor: "pointer" }}
            />
          </Tooltip>
        ) : (
          <>
            <img src="/logo-klinike.png" width="25px" alt="logo" />
            <span style={{ color: "aqua", fontSize: "14px" }}>
              Klinički Centar
            </span>
          </>
        )}
      </div>
      <Menu
        style={{ marginTop: "20px" }}
        theme="dark"
        mode="inline"
        selectedKeys={[window.location.pathname.split("/")[2]]}
        onClick={({ key }) => navigate(`/${grupaId}/${key}`)}
        items={menuItemsSidebar}
      />
      <div className="nazad-na-početnu" onClick={() => navigate("/")}>
        <PoweroffOutlined style={{ color: "white", fontSize: 20 }} />
      </div>
    </Sider>
  );
};

export default SidebarMenu;
