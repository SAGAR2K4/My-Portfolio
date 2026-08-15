import TimelineCard from "./TimelineCard";
import { journeyData } from "../../../data/journeyData";

function Timeline() {
  return (
    <div className="relative mx-auto max-w-4xl">
      {/* Vertical Line */}
      <div className="absolute left-6 top-0 h-full w-1 rounded-full bg-zinc-800 md:left-1/2 md:-translate-x-1/2">
        <div
          className="
            h-full
            w-full
            origin-top
            animate-pulse
            rounded-full
            bg-linear-to-b
            from-red-500
            via-red-400
            to-red-600
            opacity-80
          "
        />
      </div>

      <div className="space-y-10">
        {journeyData.map((item, index) => (
          <TimelineCard
            key={item.id}
            item={item}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

export default Timeline;