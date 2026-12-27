import { useState } from "react";
import { styled } from "styled-components";

const IconBtn = styled.button`
  opacity: 0.8;
  outlined: none;
  border: none;
  width: "100%";
  fontweight: "500";
  fontsize: "16px";
  height: "40px";
  transition: "width ease-in-out 0.7s 0.5s";
  border-radius: ${(props) => (props.$rounded ? "50%" : "0")};
  background-color: ${(props) =>
    props.$variant === "outlined" ? "transparent" : "#000"};
  &:hover {
    background-color: "rgb(53, 80, 112)";
    opacity: 1;
  }
  svg {
    border-radius: ${(props) => (props?.$rounded === "true" ? "50%" : "0")};
  }
  svg path {
    fill: ${(props) => (props?.$iconcolor ? props.$iconcolor : "#000")};
  }
`;
export const IconButton = ({
  color,
  iconColor,
  fullWidth,
  children,
  variant,
  rounded,
  text,
  Icon,
  sidebarIsOpen,
  sx,
  ...otherProps
}) => {
  const [isHover, setIsHover] = useState(false);

  const handleMouseEnter = () => {
    setIsHover(true);
  };
  const handleMouseLeave = () => {
    setIsHover(false);
  };

  return (
    <IconBtn
      $rounded="rounded"
      $variant={`${variant}`}
      $iconcolor={`${iconColor}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        ...sx,
      }}
      {...otherProps}
    >
      <div
        style={{
          display: "flex",
          justifyContent: text ? "flex-start" : "center",
          width: "100%",
          height: "100%",
        }}
      >
        {Icon ? Icon : ""}
      </div>
      {text && (
        <div
          style={{
            fontSize: "1.2rem",
            color: isHover ? "rgb(5, 88, 136)" : "#fff",
          }}
        >
          {text}
        </div>
      )}
    </IconBtn>
  );
};
