import { stats, toneClasses } from "./data";

const StatsStrip = () => (
  <section className="border-y border-gray-100 bg-white">
    <div className="container mx-auto px-4 grid divide-y divide-gray-100 md:grid-cols-3 md:divide-x md:divide-y-0">
      {stats.map((stat) => (
        <div key={stat.value} className="py-8 text-center md:py-10">
          <p className={`text-3xl font-heading font-bold ${toneClasses[stat.tone].text}`}>{stat.value}</p>
          <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default StatsStrip;
