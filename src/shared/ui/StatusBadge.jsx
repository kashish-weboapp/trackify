const STATUS_CONFIG = {
  active: {
    label: "Active",
    className: "bg-blue-50 text-blue-700 border border-blue-200",
    dotColor: "bg-blue-500",
  },
  unproductive: {
    label: "Unproductive",
    className: "bg-red-50 text-red-700 border border-red-200",
    dotColor: "bg-red-500",
  },
  idle: {
    label: "Idle",
    className: "bg-yellow-50 text-yellow-700 border border-yellow-200",
    dotColor: "bg-yellow-500",
  },
  away: {
    label: "Away",
    className: "bg-gray-50 text-gray-700 border border-gray-200",
    dotcolor: "bg-gray-500",
  },
  productive: {
    label: "Productive",
    className: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    dotColor: "bg-emerald-500",
  },
  neutral: {
    label: "Neutral",
    className: "bg-orange-50 text-orange-700 border border-orange-200",
    dotColor: "bg-orange-500",
  },
};
export default function StatusBadge({
  status = "neutral",
  className = "",
}) {
  const config =
    STATUS_CONFIG[status?.toLowerCase()] ||
    STATUS_CONFIG.neutral;

  return (
    <span
      className={`
        inline-flex
        items-center
        gap-1.5
        rounded-full
        px-2.5
        py-1
        text-xs
        font-medium
        whitespace-nowrap
        ${config.className}
        ${className}
      `}
    >
      <span
        className={`
          h-2
          w-2
          rounded-full
          ${config.dotColor}
        `}
      />

      {config.label}
    </span>
  );
}