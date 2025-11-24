import { useMemo } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { pieChartOptions } from "../../../utils/chartOptions";
import { pieChartColors } from "../../../utils/pieColors";
import { useLoaderData } from "react-router-dom";

ChartJS.register(ArcElement, Tooltip, Legend);

const NajvecaKolicinaSredstva = () => {
  const topKolicina = useLoaderData();

  const { labels, values } = useMemo(() => {
    if (!topKolicina || topKolicina.length === 0)
      return { labels: [], values: [] };

    const filtered = topKolicina
      .filter((item) => parseFloat(item.kolicina) > 0)
      .sort((a, b) => parseFloat(b.kolicina) - parseFloat(a.kolicina))
      .slice(0, 10);

    return {
      labels: filtered.map((item) => `${item.naziv} (${item.kolicina})`),
      values: filtered.map((item) => parseFloat(item.kolicina)),
    };
  }, [topKolicina]);

  const data = {
    labels,
    datasets: [
      {
        label: "Količina",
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
          <h2>Top 10 najvećih aktivnih količina sredstava</h2>
          <div className="pie">
            <Pie data={data} options={pieChartOptions} />
          </div>
        </>
      ) : (
        <p className="nema-podataka-statistika">
          Ne postoje dostupne količine.
        </p>
      )}
    </div>
  );
};

export default NajvecaKolicinaSredstva;
