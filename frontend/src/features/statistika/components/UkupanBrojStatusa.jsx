import { useMemo } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { KlinikaContext } from "../../../context/KlinikaContext";
import { pieChartOptions } from "../../../utils/chartOptions";
import { pieChartColors } from "../../../utils/pieColors";
import { useLoaderData } from "react-router-dom";

ChartJS.register(ArcElement, Tooltip, Legend);

const UkupanBrojStatusa = () => {
  const topStatusa = useLoaderData();

  const { oznake, vrijednosti } = useMemo(() => {
    if (!topStatusa) return { oznake: [], vrijednosti: [] };

    const osnovneOznake = ["Aktivno", "Na popravci", "Otpisano"];
    const osnovneVrednosti = [
      Number(topStatusa.aktivno) || 0,
      Number(topStatusa.na_popravci) || 0,
      Number(topStatusa.otpisano) || 0,
    ];

    const oznakeSaBrojevima = osnovneOznake.map(
      (oznaka, idx) => `${oznaka} (${osnovneVrednosti[idx]})`
    );

    return { oznake: oznakeSaBrojevima, vrijednosti: osnovneVrednosti };
  }, [topStatusa]);

  const podaci = {
    labels: oznake,
    datasets: [
      {
        label: "Status sredstava",
        data: vrijednosti,
        backgroundColor: pieChartColors.slice(0, 3),
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="statistika-podaci">
      <h2>Ukupan broj sredstava po statusu</h2>
      {vrijednosti.length === 0 ? (
        <p>Ne postoje dostupni podaci.</p>
      ) : (
        <div className="pie pie-statusi">
          <Pie data={podaci} options={pieChartOptions} />
        </div>
      )}
    </div>
  );
};

export default UkupanBrojStatusa;
