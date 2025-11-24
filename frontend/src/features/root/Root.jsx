import { Outlet } from "react-router-dom";
import LayoutDesign from "../../components/layout/Layout";
import styles from "./root.module.css";

const Root = () => {
  return (
    <div className={styles.root}>
      <LayoutDesign
        ContentComponent={
          <div className={styles.container}>
            <Outlet />
          </div>
        }
      />
    </div>
  );
};

export default Root;
