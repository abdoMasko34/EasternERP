import { CancelIcon } from "../../../assests/imgs";
import { Modal, Box, Typography } from "@mui/material";
import { IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
const Dialog = ({ open, onClose, sx, modalHeader, children, otherProps }) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      {...otherProps}
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          backgroundColor: "#fff",
          width: { sm: "98%", md: "70%", lg: "50%" },
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            variant="h6"
            sx={{ textAlign: "right", fontWeight: "bold" }}
          >
            {modalHeader}
          </Typography>
          <IconButton
            variant="outlined"
            color="error"
            onClick={() => onClose()}
          >
            <CloseIcon color="error" fontSize="small" />
          </IconButton>
        </Box>
        <div className="h-fit">{children}</div>
      </Box>
    </Modal>
  );
};
export default Dialog;
