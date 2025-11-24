import { useMemo } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { pieChartOptions } from "../../../utils/chartOptions";
import { pieChartColors } from "../../../utils/pieColors";
import { useLoaderData } from "react-router-dom";

ChartJS.register(ArcElement, Tooltip, Legend);

const BrojIstorijePoKlinici = () => {
  const topIstorija = useLoaderData();

  const { labels, values } = useMemo(() => {
    if (!topIstorija || topIstorija.length === 0)
      return { labels: [], values: [] };

    const sorted = topIstorija
      .sort((a, b) => b.broj_istorija - a.broj_istorija)
      .slice(0, 10);

    return {
      labels: sorted.map(
        (s) => `${s.komentar} (${s.sredstvo_id}) - ${s.broj_istorija}`
      ),
      values: sorted.map((s) => s.broj_istorija),
    };
  }, [topIstorija]);

  const data = {
    labels,
    datasets: [
      {
        label: "Broj istorija",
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
          <h2>Top 10 sredstava po broju istorija</h2>
          <div className="pie">
            <Pie data={data} options={pieChartOptions} />
          </div>
        </>
      ) : (
        <p className="nema-podataka-statistika">
          Ne postoje sredstva sa istorijom.
        </p>
      )}
    </div>
  );
};

export default BrojIstorijePoKlinici;
