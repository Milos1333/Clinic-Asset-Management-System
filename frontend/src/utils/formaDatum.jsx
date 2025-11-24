export const formatDatum = (value = {}) => {
  if (!value) return "";

  try {
    const date = new Date(value);
    return (
      date.toLocaleDateString("sr-Latn-BA", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }) +
      "  - " +
      date.toLocaleTimeString("sr-Latn-BA", {
        hour: "2-digit",
        minute: "2-digit",
      })
    );
  } catch (err) {
    console.error("Greška pri formatiranju datuma:", err);
    return value;
  }
};
