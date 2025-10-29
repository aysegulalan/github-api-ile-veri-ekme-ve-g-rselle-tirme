import { PieChart, Pie, Tooltip, Cell, Legend, ResponsiveContainer } from "recharts";

// GitHub’a benzer renk paleti
const GITHUB_COLORS = {
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  TypeScript: "#3178c6",
  C: "#555555",
  "C++": "#f34b7d",
  Java: "#b07219",
  Go: "#00ADD8",
  PHP: "#4F5D95",
  Ruby: "#701516",
  Shell: "#89e051",
  Other: "#9e9e9e",
};

function RepoChart({ data, theme }) {
  // Dillerin renkleri eşleşmezse "Other" olarak atıyoruz
  const chartData = data.map((item) => ({
    ...item,
    color: GITHUB_COLORS[item.name] || GITHUB_COLORS["Other"],
  }));

  return (
    <div style={{ textAlign: "center" }}>
      <h3 style={{ marginBottom: "10px" }}>📊 Dil Dağılımı</h3>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="40%"
              cy="50%"
              outerRadius={100}
              label={({ name, value }) => `${name} (${value})`}
              labelLine={false}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  stroke="var(--bg-color)"
                  strokeWidth={2}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, name) => [`${value} repo`, name]}
              contentStyle={{
                backgroundColor: "var(--card-bg)",
                border: "1px solid var(--border-color)",
                color: "var(--text-color)",
              }}
            />

            <Legend
              layout="vertical"
              align="right"
              verticalAlign="middle"
              wrapperStyle={{
                paddingLeft: "10px",
                fontSize: "14px",
                lineHeight: "22px",
              }}
              formatter={(value) => {
                const color =
                  chartData.find((d) => d.name === value)?.color ||
                  GITHUB_COLORS["Other"];
                return (
                  <span style={{ color: theme === "light" ? "#000" : "#fff" }}>
                    <span
                      style={{
                        display: "inline-block",
                        width: "12px",
                        height: "12px",
                        backgroundColor: color,
                        borderRadius: "3px",
                        marginRight: "6px",
                      }}
                    ></span>
                    {value}
                  </span>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RepoChart;
