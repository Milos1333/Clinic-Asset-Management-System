export const getStatusSredstva = (sredstvo) => {
  if (
    (sredstvo.kolicina || 0) === 0 &&
    (sredstvo.kolicina_na_popravci || 0) === 0
  )
    return "Otpisano";
  if (sredstvo.kolicina_na_popravci > 0 && (sredstvo.kolicina || 0) === 0)
    return "Na popravci";
  return "Aktivno";
};

export const getBojaStatusa = (sredstvo) => {
  const status = getStatusSredstva(sredstvo);
  const boje = {
    Aktivno: "green",
    "Na popravci": "orange",
    Otpisano: "red",
  };
  return boje[status] || "black";
};
