function getDate(d, type = "normal") {
  let date = type === "normal" ? d : d.toDate();
  // Destructuring Date Components

  const year = date.getFullYear();
  const month = date.getMonth() + 1; // Months are zero-based (0 = January)
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  return `${year}-${month}-${day}`;
}
export { getDate };
// const d = new Date().toISOString
