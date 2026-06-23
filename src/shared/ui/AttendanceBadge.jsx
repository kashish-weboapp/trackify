const ATTENDANCE_CONFIG = {
  present: {
    label: "Present",
    dotColor: "bg-green-500",
  },

  absent: {
    label: "Absent",
    dotColor: "bg-red-500",
  },

  holiday: {
    label: "Holiday",
    dotColor: "bg-blue-500",
  },

  half_day: {
    label: "Half Day",
    dotColor: "bg-yellow-500",
  },
};

export default function AttendanceBadge({
  status = "present",
}) {
  const config =
    ATTENDANCE_CONFIG[status?.toLowerCase()] ||
    ATTENDANCE_CONFIG.absent;

  return (
    <div className="inline-flex items-center gap-2">
      <span
        className={`
          h-3.5
          w-3.5
          rounded-full
          ${config.dotColor}
        `}
      />
      <span className="text-sm font-medium text-gray-700">
        {config.label}
      </span>
    </div>
  );
}