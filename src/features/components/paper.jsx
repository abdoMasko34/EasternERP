const paperStyle = {
  padding: "10px",
  backgroundColor: "rgba(255, 255, 255, 1)",
  boxShadow: "0 0 4px 6px rgba(230 , 230 , 230, 0.2)",
};
export const Paper = ({ children, sx }) => {
  return <div style={{ ...paperStyle, ...sx }}>{children}</div>;
};
