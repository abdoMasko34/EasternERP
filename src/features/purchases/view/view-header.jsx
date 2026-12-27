import EasternLogo from "../../../assests/imgs/eastern_logo2.png";
import styled from "styled-components";
import { Typography } from "../../components/typography";
import { useTranslation } from "react-i18next";

const Header = styled.div`
  border-bottom: 1px solid #444;
  width: 100%;
  display: grid;
  grid-template-rows: 1fr;
  grid-template-columns: 1fr 80px 1fr;
`;

const ViewInvoiceHeader = () => {
  const { t } = useTranslation();
  return (
    <Header>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <Typography
          variant={"body1"}
          sx={{ fontWeight: "bold", textAlign: "center" }}
        >
          {t("invoice.invoice_header_one")}
        </Typography>
        <Typography
          variant={"body1"}
          sx={{ fontWeight: "bold", textAlign: "center" }}
        >
          {t("invoice.invoice_header_two")}
        </Typography>
        <Typography
          variant={"body1"}
          sx={{
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          {t("invoice.owner")}
        </Typography>
        <Typography
          variant={"body1"}
          sx={{
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          {t("invoice.work_place")}
        </Typography>
      </div>
      <div
        style={{
          width: "100px",
          height: "100px",
        }}
      >
        <img
          src={EasternLogo}
          alt="logo"
          style={{
            width: "100%",
            height: "100%",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-end",
        }}
      >
        <Typography
          variant={"body1"}
          sx={{
            fontWeight: "bold",
          }}
        >
          Kompaniya Rojhilat
        </Typography>
        <Typography
          variant={"body1"}
          sx={{
            fontWeight: "bold",
            textAlign: "left",
          }}
        >
          Bazirganiya Genim û Xwarina Heywanan
        </Typography>
        <Typography variant={"body1"} sx={{ fontWeight: "bold" }}>
          Mehmoud Isso
        </Typography>
        <Typography variant={"body1"} sx={{ fontWeight: "bold" }}>
          Derbisya - riha serikanya
        </Typography>
      </div>
    </Header>
  );
};

export default ViewInvoiceHeader;
