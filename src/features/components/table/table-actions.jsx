import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
// import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import { getEditingItemById } from "../../../app/global_reducer/actions";
import { GridActionsCellItem } from "@mui/x-data-grid";
import { setEditingItem } from "../../../app/global_reducer/slice";

const TableActions = ({ params, onDelete, onEdit }) => {
  const navigate = useNavigate();

  const dispatch  = useDispatch();
  
  return [
    <GridActionsCellItem
      icon={<EditIcon color="success" />}
      label="Edit"
      className="textPrimary"
      onClick={() => {
        dispatch(setEditingItem(params?.row));
        onEdit(params.row);
      }}
      color="inherit"
    />,
    <GridActionsCellItem
      icon={<DeleteIcon color="error" />}
      label="Delete"
      className="textPrimary"
      onClick={() => onDelete(params.row)}
      color="inherit"
    />,

    <GridActionsCellItem
      onClick={() => navigate(`view/${params.row.id}`)}
      icon={<VisibilityIcon color="primary" name="view" />}
      label="View"
      className="textPrimary"
      color="inherit"
    />,
  ];
};

export default TableActions;
