/**
 *
 * @param { {variant:  'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'|'subtitle1' | 'subtitle2'| 'body1'|'body2'}} props
 * @returns
 */
const switchProps = (variant) => {
  let styleObj = {};
  switch (variant) {
    case "subtitle1":
      styleObj = {
        fontSize: "14px",
        fontWeight: "400",
      };
      break;
    case "subtitle2":
      styleObj = {
        fontSize: "16px",
        fontWeight: "300",
      };
      break;
    case "body1":
      styleObj = {
        fontSize: "18px",
        fontWeight: "500",
      };
      break;
    case "body2":
      styleObj = {
        fontSize: "20px",
        fontWeight: "400",
      };
      break;
    case "h1":
      styleObj = {
        fontSize: "32px",
        fontWeight: "700",
      };
      break;
    case "h2":
      styleObj = {
        fontSize: "30px",
        fontWeight: "700",
      };
      break;
    case "h3":
      styleObj = {
        fontSize: "28px",
        fontWeight: "500",
      };
      break;
    case "h4":
      styleObj = {
        fontSize: "26px",
        fontWeight: "500",
      };
      break;
    case "h5":
      styleObj = {
        fontSize: "24px",
        fontWeight: "500",
      };
      break;
    case "h6":
      styleObj = {
        fontSize: "22px",
        fontWeight: "500",
      };
      break;
    default:
      styleObj = {
        fontSize: "",
        fontWeight: "",
      };
      break;
  }
  return { styleObj };
};

export function Typography({ children, variant, sx }) {
  const { styleObj } = switchProps(variant);

  return <h1 style={{ ...styleObj, ...sx }}>{children}</h1>;
}
