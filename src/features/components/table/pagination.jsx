import { ArrowLeft, ArrowRight } from "../../../assests/imgs";
import { useTranslation } from "react-i18next";
import { NumToArr } from "../../../utils/numToArr";

const Pagination = ({ data, perPage, setPage, pageCount }) => {
  const { t } = useTranslation();
  const pageNumList = Math.ceil(data.length / perPage);

  return (
    <div
      className="p-1 bg-white shadow-xl rounded-xl"
      style={{
        direction: "ltr",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span className="rounded shadow-xl bg-gray-500 p-1 text-white font-semibold">
        {t("table.pagination.total")}: {data.length}
      </span>
      <div className="w-80 flex justify-between">
        <span
          style={{ padding: "0 8px" }}
          className="rounded shadow-xl bg-gray-500 p-1 text-white font-semibold"
        >
          {t("table.pagination.pages")}{" "}
          {pageCount / perPage + 1 + "/" + Math.ceil(data.length / perPage)}
        </span>
        <button className="rounded shadow-xl bg-gray-400 hover:bg-gray-300">
          <ArrowLeft
            className="transition ease-in duration-100 
            fill-white hover:fill-blue-900"
            onClick={() =>
              setPage((count) => (count > 0 ? count - perPage : 0))
            }
          />
        </button>
        {NumToArr(pageNumList).map((el) => {
          return (
            <span
              key={el}
              className={`px-2 rounded font-semibold 
            text-blue-900 
            transition ease-out duration-300
            hover:text-blue-800 hover:bg-gray-300 
            cursor-pointer ${
              pageCount / perPage === el - 1 ? "bg-blue-500 text-white" : ""
            }
            ${
              pageCount / perPage === el ||
              pageCount / perPage === el - 1 ||
              el === NumToArr(pageNumList)[NumToArr(pageNumList).length - 1] ||
              el === 1
                ? ""
                : "hidden"
            }
            `}
              onClick={() => {
                setPage(el === 1 ? 0 : (el - 1) * perPage);
              }}
            >
              {el}
            </span>
          );
        })}
        <button className="rounded shadow-xl bg-gray-400 hover:bg-gray-300">
          <ArrowRight
            className="transition ease-in duration-100 
            fill-white hover:fill-blue-900"
            onClick={() =>
              setPage((count) =>
                data.length > count + perPage ? count + perPage : count
              )
            }
          />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
