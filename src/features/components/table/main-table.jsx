import * as React from "react";
import {
  TableHead,
  TablePagination,
  TableContainer,
  tableCellClasses,
  TableCell,
  TableBody,
  TableRow,
  Table,
  Box,
  Paper,
} from "@mui/material";
import { createTheme, Grid, gridClasses, Stack, styled } from "@mui/material";
import { useTranslation } from "react-i18next";
import { DataGrid } from "@mui/x-data-grid";
import { indigo, grey, green, red } from "@mui/material/colors";
import {
  GridRowModes,
  GridRowEditStopReasons,
  Toolbar,
  ToolbarButton,
  gridEditRowsStateSelector,
  useGridSelector,
  useGridApiContext,
  GridActionsCell,
  GridActionsCellItem,
} from "@mui/x-data-grid";
import DeleteModal from "../modal/delete-modal";
import EditModal from "../modal/edit-modal";
import { useDispatch } from "react-redux";
import { Typography } from "../typography";

const theme = createTheme({
  palette: {
    primary: {
      main: indigo[500],
    },
  },
});

// export const ActionHandlersContext = React.createContext({
//   handleCancelClick: () => {},
//   handleDeleteClick: () => {
//     openDeleteModal(true);
//   },
//   handleEditClick: () => {},
//   handleSaveClick: () => {},
// })

const pageSize = 10;

const headerHeight = 56;
const footerHeight = 52;

const rowHeight = (500 - headerHeight - footerHeight) / pageSize;

const CustomNoRowsOverlay = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontWeight: "bold",
          color: grey[700],
        }}
      >
        No rows to display
      </Typography>
    </Box>
  );
};

const MainTable = React.memo(
  ({
    tableData,
    headers,
    tableRows,
    tableHeight,
    editSize,
    editInputs,
    editReducer,
    setEditModalState,
    editModalState,
    deleteAction,
    collectionName,
    getItemToEdit,
    getRowClassName,
    Sx,
  }) => {
    const { t } = useTranslation();

    const [openEdit, setOpenEdit] = React.useState(false);
    const [deleteOpen, setDeleteOpen] = React.useState(false);
    const [itemToDelete, setItemToDelete] = React.useState(null);
    const [editingItem, setEditingItem] = React.useState(null);
    const dispatch = useDispatch();

    const handleEdit = (row) => {
      setOpenEdit(true);
      setEditingItem(row);
    };

    const handleDelete = (row) => {
      setItemToDelete(row);
      setDeleteOpen(true);
    };

    const columns = headers({
      onDelete: handleDelete,
      onEdit: handleEdit,
    });

    // const columns = React.useMemo(() =>
    //   headers({ onEdit: handleEdit, onDelete: handleDelete }),
    // );
    const [rows, setRows] = React.useState();
    const [rowModesModel, setRowModesModel] = React.useState({});

    React.useEffect(() => {
      setRows(tableData);
    }, [tableData]);

    // const actionHandlers = React.useMemo(
    //   () => ({
    //     handleEditClick: (id) => {
    //       setOpenEditModal(true);
    //       // setRowModesModel((prevRowModesModel) => ({
    //       //   ...prevRowModesModel,
    //       //   [id]: { mode: GridRowModes.Edit },
    //       // }));
    //     },
    //     // handleSaveClick: (id) => {
    //     //   setRowModesModel((prevRowModesModel) => ({
    //     //     ...prevRowModesModel,
    //     //     [id]: { mode: GridRowModes.View },
    //     //   }));
    //     // },
    //     handleDeleteClick: (id) => {
    //       // setRows((prevRows) => prevRows.filter((row) => row.id !== id));

    //       setOpenDeleteModal(true);
    //     },

    //     // handleCancelClick: (id) => {
    //     //   setRowModesModel((prevRowModesModel) => {
    //     //     return {
    //     //       ...prevRowModesModel,
    //     //       [id]: { mode: GridRowModes.View, ignoreModifications: true },
    //     //     };
    //     //   });

    //     //   setRows((prevRows) => {
    //     //     const editedRow = prevRows.find((row) => row.id === id);
    //     //     if (editedRow.isNew) {
    //     //       return prevRows.filter((row) => row.id !== id);
    //     //     }
    //     //     return prevRows;
    //     //   });
    //     // },
    //   }),
    //   [],
    // );

    return (
      <Paper
        sx={{
          height: "70vh",
          width: "100%",
        }}
      >
        <Grid
          sx={{
            display: "flex",
            flexDirection: "column",
            height: "70vh",
          }}
        >
          <DataGrid
            columnHeaderHeight={headerHeight}
            getRowClassName={getRowClassName}
            // disableColumnFilter={true}
            // disableColumnSelector={true}
            // disableDensitySelector={true}
            // disableSelectionOnClick={true}
            // disableColumnMenu={true}
            // disableRowSelectionOnClick={true}
            // disableColumnSorting={false}
            // disableColumnReorder={true}
            // sortingOrder={null}
            // ordering={false}
            // sortingMode=""
            // sortingMode={"client"}
            // disableColumnReorder={true}
            // autoHeight={false}
            // rowHeight={rowHeight}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSizeOptions: [5, 8, 10, 20],
                  pageSize: 10,
                  page: 0,
                },
              },
            }}
            rows={tableData}
            columns={columns.map((col) => {
              return {
                ...col,
                renderHeader: (params) => <strong>{t(col.headerName)}</strong>,
              };
            })}
            cellWidth={"auto"}
            slots={{
              noRowsOverlay: CustomNoRowsOverlay,
            }}
            sx={(theme) => ({
              [`& .${gridClasses.row}`]: {
                bgcolor: grey[200],
                ...theme.applyStyles("dark", { bgcolor: grey[900] }),
              },
              "& .MuiDataGrid-cell": {
                textAlign: "center",
              },
              "& .MuiDataGrid-columnHeaderTitleContainer": {
                justifyContent: "center",
                width: "100%",
              },

              "& .MuiDataGrid-columnHeader": {
                fontWeight: "bold",
                backgroundColor: indigo[500],
                color: "white",
                display: "flex",
              },

              // "& .MuiDataGrid-row:nth-of-type(odd)": {
              //   backgroundColor: grey[200],
              // },
              "& .received-row": {
                backgroundColor: green[50],
                color: green[700],
              },
              "& .given-row": {
                backgroundColor: red[50],
                color: red[700],
              },
              "& .received-row:hover, & .given-row:hover": {
                backgroundColor: "#e0e0e0",
              },
              ...Sx,
            })}
          />
        </Grid>

        <EditModal
          size={editSize}
          inputs={editInputs}
          open={openEdit}
          onClose={() => setOpenEdit(false)}
          item={editingItem}
          modalName={collectionName}
          setModalState={setEditModalState}
          modalState={editModalState}
          modalHeader={t("actions.edit")}
          actionMethod={(data) => {
            dispatch(
              editReducer(
                {
                  ...data,
                  id: editingItem?.id,
                },
                () => setOpenEdit(false),
                () => {},
              ),
            );
          }}
        />
        <DeleteModal
          deleteTitle={"anything"}
          collectionName={collectionName || "a"}
          deleteAction={deleteAction}
          open={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          item={itemToDelete}
          modalName={"accounts"}
          modalHeader={t("actions.delete")}
        />
      </Paper>
    );
  },
);

export default MainTable;
