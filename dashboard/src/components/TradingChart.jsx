import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
);

// 🔴 Zerodha-style price tag plugin
const priceTagPlugin = {
  id: "priceTag",
  afterDatasetsDraw(chart) {
    const { ctx, scales } = chart;
    const dataset = chart.data.datasets[0];
    const lastValue = dataset.data[dataset.data.length - 1];

    const x = scales.x.right;
    const y = scales.y.getPixelForValue(lastValue);

    ctx.save();
    ctx.fillStyle = "#ff5722"; // Zerodha orange
    ctx.fillRect(x - 55, y - 12, 50, 22);

    ctx.fillStyle = "#fff";
    ctx.font = "12px sans-serif";
    ctx.fillText(`₹ ${lastValue}`, x - 50, y + 5);
    ctx.restore();
  },
};

const TradingChart = () => {
  const prices = [120, 125, 123, 130, 128];

  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [
      {
        data: prices,
        borderWidth: 2,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: { display: true },
      y: { display: true },
    },
  };

  return (
    <div style={{ width: "300px", height: "200px" }}>
      <Line data={data} options={options} plugins={[priceTagPlugin]} />
    </div>
  );
};

export default TradingChart;
