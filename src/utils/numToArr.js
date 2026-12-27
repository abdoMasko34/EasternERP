export const NumToArr = (n) => {
  let arr = [];
  for (let i = 0; i < n; i++) {
    arr.push(i + 1);
  }
  return arr;
};

// data length
// page count 0
// perpage exp: 6
// page lists nums 1 , 2 , 3 , 4
// left right pages
// left 0 - 6 first 0 second 6 third 12
// right 0 + 6 first 12 sec 6 third 0 
// 1 * 0  first 0 sec 6 third 12