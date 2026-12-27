const warehouseModalInputs = (state) => {
  return [
    {
      name: "name",
      type: "text",
      value: state?.name || "",
      label: "accounts.name",
    },
    {
      name: "place",
      type: "text",
      value: state?.place || "",
      label: "accounts.place",
    },
  ];
};

const warehouseFilters = (state) => {
  return [
    {
      name: "name",
      type: "text",
      value: state?.name || "",
      label: "accounts.name",
      placeholder: "accounts.name",
    },
    {
      name: "place",
      type: "text",
      value: state?.place || "",
      label: "accounts.place",
      placeholder: "accounts.place",
    },
  ];
};

export { warehouseFilters, warehouseModalInputs };
