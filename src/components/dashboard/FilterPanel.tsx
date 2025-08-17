"use client";

// Deutsch/English: Filter-Panel für Dashboard

type FilterPanelProps = {
  departments: string[];
  selectedDepartment: string;
  onDepartmentChange: (dept: string) => void;
  dateRange: { start: string; end: string };
  onDateRangeChange: (range: { start: string; end: string }) => void;
};

export default function FilterPanel({
  departments,
  selectedDepartment,
  onDepartmentChange,
  dateRange,
  onDateRangeChange,
}: FilterPanelProps) {
  return (
    <div className="bg-white rounded-lg border p-4 mb-6">
      <h3 className="text-lg font-medium mb-4">Filter</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Abteilung
          </label>
          <select
            value={selectedDepartment}
            onChange={(e) => onDepartmentChange(e.target.value)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Alle</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Startdatum
          </label>
          <input
            type="date"
            value={dateRange.start}
            onChange={(e) => onDateRangeChange({ ...dateRange, start: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Enddatum
          </label>
          <input
            type="date"
            value={dateRange.end}
            onChange={(e) => onDateRangeChange({ ...dateRange, end: e.target.value })}
            className="w-full border rounded px-3 py-2"
          />
        </div>
      </div>
    </div>
  );
}

