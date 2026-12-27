import styled from "styled-components";
import { ArrowUp } from "../../../assests/imgs";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const Select = styled.input`
  position: relative;
  display: none;
  width: 100%;
  direction: rtl;
  text-align: right;
  padding-right: ${(props) => (props.search ? "35px" : "15px")};
  box-shadow: 2px 2px 4px 1px rgba(0, 0, 0, 0.2);
  // border: ${(props) => (props?.isValid ? "none" : "1px solid red")};
`;

const FakeInput = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  padding: 0 10px;
  font-weight: 500;
  width: 100%;
  direction: rtl;
  text-align: right;
  border-radius: 4px;
  outline: none;
  border: none;
  box-shadow: 2px 2px 4px 1px rgba(0, 0, 0, 0.2);
`;

const Menu = styled.div`
  width: 100%;
  position: absolute;
  z-index: 12;
  display: ${(props) => (props?.open ? "block" : "none")};
  opacity: ${(props) => (props?.open ? "1" : "0")};
  top: 0;
  left: 0;
  background-color: #fff;
  transform: translateY(40px);
  border-radius: 5px;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  transition: opacity 0.3s ease, transform 0.3s ease;
  overflow: hidden;
  div {
    padding: 8px 10px;
  }
  div:hover {
    opacity: 0.7;
    background-color: #ddd;
  }
`;
const DropDownMenu = ({ options, name, value, handleChange }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(options[0].value);

  const handleOptionClick = (option, name) => {
    setSelectedValue(option.value);
    handleChange(option.value, name);
    setOpen(false);
  };
  return (
    <div>
      <FakeInput
        className="h-12"
        onClick={() => {
          setOpen(true);
        }}
      >
        {t(`${name}.${selectedValue}`)}
      </FakeInput>
      <Select
        id={name}
        name={name}
        value={selectedValue || value}
        onChange={handleChange}
        placeholder={t(`${name}.${selectedValue}`)}
      />
      <ArrowUp
        style={{
          position: "absolute",
          left: "0",
          top: "50%",
          transform: "translateY(-50%)",
        }}
      />

      <Menu open={open} onMouseLeave={() => setOpen(false)}>
        {options.map((el) => {
          return (
            <div
              key={el.name}
              onClick={() => handleOptionClick(el, name)}
              style={{ fontWeight: "600" }}
            >
              {t(el.name)}
            </div>
          );
        })}
      </Menu>
    </div>
  );
};

export default DropDownMenu;
