const addAlphaToRgb = (s, a) => {
  let nText = s.substring(s.length - 1, 0);
  // let r = s.substring(s.length - 3, s.length - 1);
  return nText.concat(` , ${a} )`);
};

export { addAlphaToRgb };
