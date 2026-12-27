import { useTranslation } from "react-i18next";
import { Typography } from "../components/typography";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getWareHousesAsync } from "./reducer/actions";
import WareHouseFilter from "./components/warehouses-filter";
import UseLocalStorage from "../../hooks/use-local-storage";
import Card from "../components/card";
import { WareHouseIcon } from "../../assests/imgs";
import CardHandler from "../components/card";
function WareHouses() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getWareHousesAsync(setLoading));
  }, [dispatch]);
  const wares = useSelector((state) => state.warehouses?.warehouses);

  const [warehouseState, setWarehouseState] = UseLocalStorage(
    "warehouseState",
    {
      name: "",
      place: "",
    },
  );
  return (
    <div>
      <WareHouseFilter
        inputState={warehouseState}
        setInputState={setWarehouseState}
        filterState={warehouseState}
        setFiltersState={setWarehouseState}
      />
      <div
        style={{
          margin: "10px 0",
          display: "grid",
          gridTemplateColumns: "repeat(3 , 1fr)",
          gridTemplateRows: "auto",
          gap: "30px",
        }}
      >
        {wares?.map(({ id, name, place }) => {
          return (
            <CardHandler
              key={id}
              icon={
                <WareHouseIcon
                  style={{
                    width: "60px",
                    height: "60px",
                  }}
                />
              }
              title={name}
              subtitle={place}
            />
          );
        })}
      </div>
    </div>
  );
}

export default WareHouses;
