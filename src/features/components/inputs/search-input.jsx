import { ArrowUp } from "../../../assests/imgs";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const SearchInput = ({ name, value, handleChange, searchOptions }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState({});
  const [options, setOptions] = useState([]);
  console.log(searchValue);

  const handleOptionClick = (option) => {
    setSearchValue(option);
    handleChange(option.id, name);
    setOpen(false);
  };

  const getOptions = async () => {
    const searchs = await searchOptions({ name: searchValue });
    setOptions(searchs);
  };
  useEffect(() => {
    getOptions();
  }, [searchValue]);
  return (
    <div
      onClick={() => {
        setOpen(true);
      }}
    >
      <input
        className={`h-12 py-1 px-2 border border-gray-100 
        w-full text-right drop-shadow-lg rounded-md 
        outline-none focus:border-blue-400`}
        onChange={(e) => setSearchValue(e.target.value)}
        name={name}
        value={searchValue.name}
      />

      <ArrowUp
        style={{
          position: "absolute",
          left: "0",
          top: "50%",
          width: "30px",
          transform: "translateY(-50%)",
        }}
      />

      <div
        className={`w-full px-2 rounded 
          absolute bg-white drop-shadow-lg
          transition ease-out duration-300
          ${open ? "opacity-100" : "hidden opacity-0"}
          `}
        open={open}
        onMouseLeave={() => setOpen(false)}
      >
        {options &&
          options.map((el) => {
            return (
              <div
                key={el.name}
                onClick={() => handleOptionClick(el)}
                style={{ fontWeight: "600" }}
              >
                {t(el.name)}
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default SearchInput;
