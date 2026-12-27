import styles from "./DashboardOverviewMotion.module.css";

const DashboardOverviewMotion = ({ children, className = "" }) => {
  return <div className={`${styles.overview} ${className}`}>{children}</div>;
};

export default DashboardOverviewMotion;
