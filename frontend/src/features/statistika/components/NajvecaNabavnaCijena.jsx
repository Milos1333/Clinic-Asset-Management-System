import { useMemo } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { pieChartOptions } from "../../../utils/chartOptions";
import { pieChartColors } from "../../../utils/pieColors";
import { useLoaderData } from "react-router-dom";

ChartJS.register(ArcElement, Tooltip, Legend);

const NajvecaNabavnaCijena = () => {
  const topNabavna = useLoaderData();

  const { labels, values } = useMemo(() => {
    if (!topNabavna || topNabavna.length === 0)
      return { labels: [], values: [] };

    const filtered = topNabavna
      .filter((item) => parseFloat(item.nabavna_vrijednost) > 0)
      .sort(
        (a, b) =>
          parseFloat(b.nabavna_vrijednost) - parseFloat(a.nabavna_vrijednost)
      )
      .slice(0, 10);

    return {
      labels: filtered.map(
        (item) => `${item.naziv} (${item.nabavna_vrijednost} KM)`
      ),
      values: filtered.map((item) => parseFloat(item.nabavna_vrijednost)),
    };
  }, [topNabavna]);

  const data = {
    labels,
    datasets: [
      {
        label: "Nabavna vrijednost",
        data: values,
        backgroundColor: pieChartColors,
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="statistika-podaci">
      {values.length > 0 ? (
        <>
          <h2>10 najvećih nabavnih vrijednosti sredstava</h2>
          <div className="pie">
            <Pie data={data} options={pieChartOptions} />
          </div>
        </>
      ) : (
        <p className="nema-podataka-statistika">
          Ne postoje sredstva sa nabavnom vrijednošću većom od 0.
        </p>
      )}
    </div>
  );
};

export default NajvecaNabavnaCijena;
