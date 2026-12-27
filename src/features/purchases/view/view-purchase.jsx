import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { Paper } from "../../components/paper";
import { ButtonHandler } from "../../components/button/button-handler";
import ItemLabel from "../../components/item-label";
import EasternLogo from "../../../assests/imgs/eastern_logo2.png";
import ViewHeader from "../view/view-header";
import { ArrowBack } from "../../../assests/imgs";
import { useEffect } from "react";
import { getPurchasesByIdAsync } from "../reducer/actions";
import { getAccountByIdAsync } from "../../accounts/reducer/actions";
const ViewPurchase = () => {
  const PurchaseLabels = [
    "itemType",
    "amount",
    "price",
    "note",
    "expenses",
    "totalPrice",
    "paymentType",
    "date",
    "clientId",
  ];
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { id } = useParams();

  useEffect(() => {
    dispatch(getPurchasesByIdAsync(id));
  }, [dispatch, id]);
  const item = useSelector((state) => state.purchases?.purchase);
  const clientAccount = useSelector((state) => state.accounts?.accountView);
  useEffect(() => {
    dispatch(getAccountByIdAsync(item?.clientId));
  }, [dispatch, id, item.clientId]);

  return (
    <div>
      <Paper
        sx={{
          borderRadius: "10px",
          width: "100%",
          height: "80vh",
          padding: "10px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexDirection: "column",
        }}
      >
        <ViewHeader />
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexDirection: "column",
          }}
        >
          <img
            src={EasternLogo}
            alt="logo"
            style={{
              position: "absolute",
              width: "100px",
              height: "100px",
              top: "50%",
              left: "50%",
              transform: "translate(-50% , -50%)",
              opacity: "0.5",
            }}
          />
          {item &&
            Object.entries(item)
              .filter((el) => {
                return PurchaseLabels.some((e) => el.includes(e));
              })
              .map((el) => {
                return el[0] === "paymentType" ? (
                  <ItemLabel
                    key={el[1]}
                    label={`table.${el[0]}`}
                    itemData={t(`paymentType.${el[1]}`)}
                  />
                ) : el[0] === "clientId" ? (
                  <ItemLabel
                    key={el[1]}
                    label={`table.client`}
                    itemData={clientAccount?.name}
                  />
                ) : (
                  <ItemLabel
                    key={el[1]}
                    label={`table.${el[0]}`}
                    itemData={el[1]}
                  />
                );
              })}
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <ButtonHandler sx={{ margin: "0 10px" }}>
              {t("actions.edit")}
            </ButtonHandler>
            <ButtonHandler className="mx-1" variant="outlined" type="button">
              {t("actions.print")}
            </ButtonHandler>
            <ButtonHandler
              className="flex justify-between items-center"
              variant="outlined"
              type="button"
              onClick={() => navigate("/purchases")}
            >
              {t("actions.back")}
              <ArrowBack
                style={{
                  fill: "white",
                  height: "1.2rem",
                  width: "1.2rem",
                }}
              />
            </ButtonHandler>
          </div>
        </div>
      </Paper>
    </div>
  );
};

export default ViewPurchase;
