import { useState } from "react";
import { SearchIcon } from "../../../assests/imgs";
import DropDownMenu from "./drop-down-menu";
import SearchInput from "./search-input";

const SwitchType = ({
  label,
  select,
  value,
  name,
  fullWidth,
  handleChange,
  selectOptions,
  searchOptions,
  search,
  type,
  isValid,
  setIsValid,
  sx,
  ...otherProps
}) => {
  let comp = <></>;
  switch (type) {
    case "select":
      comp = (
        <DropDownMenu
          id={name}
          options={selectOptions}
          handleChange={handleChange}
          name={name}
          value={value}
          onBlur={() => {
            if (
              value === "" ||
              value === null ||
              value === undefined ||
              value === 0
            ) {
              setIsValid(false);
            } else {
              setIsValid(true);
            }
          }}
        />
      );
      break;
    case "search":
      comp = (
        <SearchInput
          options={selectOptions}
          searchOptions={searchOptions}
          name={name}
          value={value}
          handleChange={handleChange}
        />
      );
      break;
    default:
      comp = (
        <input
          className={`h-12 py-1 px-2 border border-gray-100 
        w-full text-right drop-shadow-lg rounded-md 
        outline-none focus:border-blue-400 ${!isValid ? "border-red-700" : ""}`}
          type={type}
          name={name}
          value={value}
          onChange={(e) => handleChange(e.target.value, e.target.name)}
          onBlur={() => {
            if (
              value === "" ||
              value === null ||
              value === undefined ||
              value === 0
            ) {
              setIsValid(false);
            } else {
              setIsValid(true);
            }
          }}
          placeholder={label}
          {...otherProps}
        ></input>
      );
      break;
  }
  return comp;
};

export const InputHandler = ({
  label,
  select,
  value,
  name,
  fullWidth,
  handleChange,
  selectOptions,
  searchAction,
  search,
  type,
  sx,
  ...otherProps
}) => {
  const [isValid, setIsValid] = useState(true);

  return (
    <div style={{ width: "100%", position: "relative" }}>
      {search && (
        <SearchIcon
          style={{
            position: "absolute",
            top: 0,
            left: "10px",
            transform: "translateY(45%)",
            opacity: 0.7,
          }}
        />
      )}
      {SwitchType({
        label,
        select,
        value,
        name,
        fullWidth,
        handleChange,
        selectOptions,
        searchAction,
        search,
        type,
        isValid,
        setIsValid,
        sx,
        ...otherProps,
      })}
    </div>
  );
};
