import { useContext, useMemo } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { KlinikaContext } from "../../../context/KlinikaContext";
import { pieChartOptions } from "../../../utils/chartOptions";
import { pieChartColors } from "../../../utils/pieColors";

ChartJS.register(ArcElement, Tooltip, Legend);

const TopAmortizovanaVrijednost = () => {
  const { topAmortizovana } = useContext(KlinikaContext);

  const { labels, values } = useMemo(() => {
    if (!topAmortizovana || topAmortizovana.length === 0)
      return { labels: [], values: [] };

    const filtered = topAmortizovana
      .filter((item) => parseFloat(item.amortizovana_vrijednost) > 0)
      .sort(
        (a, b) =>
          parseFloat(b.amortizovana_vrijednost) -
          parseFloat(a.amortizovana_vrijednost)
      )
      .slice(0, 10);

    return {
      labels: filtered.map(
        (item) => `${item.naziv}  (${item.amortizovana_vrijednost} KM)`
      ),
      values: filtered.map((item) => parseFloat(item.amortizovana_vrijednost)),
    };
  }, [topAmortizovana]);

  return (
    <div className="statistika-podaci">
      {values.length > 0 ? (
        <>
          <h2>10 najvećih amortizovanih vrijednosti sredstava</h2>
          <div className="pie">
            <Pie
              data={{
                labels,
                datasets: [
                  {
                    data: values,
                    backgroundColor: pieChartColors,
                    borderWidth: 1,
                  },
                ],
              }}
              options={pieChartOptions}
            />
          </div>
        </>
      ) : (
        <p className="nema-podataka-statistika">
          Ne postoje sredstva sa amortizovanom vrijednošću većom od 0.
        </p>
      )}
    </div>
  );
};

export default TopAmortizovanaVrijednost;
