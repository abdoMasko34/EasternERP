import Button from "@mui/material/Button";

import { createTheme } from "@mui/material/styles";
import { indigo } from "@mui/material/colors";

const theme = createTheme({
  palette: {
    primary: {
      main: indigo[500],
    },
  },
});

export const ButtonHandler = ({
  color = "primary",
  fullWidth,
  children,
  size,
  iconButton,
  variant,
  className,
  sx,
  ...otherProps
}) => {
  return (
    <Button
      className={className}
      variant={variant || "contained"}
      size={size || "large"}
      color={color}
      {...otherProps}
      theme={theme}
    >
      {children}
    </Button>
  );
};
