import { useState } from "react";
import FilterChips from "../FilterChips";

export default function FilterChipsExample() {
  const [selected, setSelected] = useState<string[]>(["Quick"]);
  
  const filters = ["Quick", "Budget-Friendly", "Vegetarian", "Dairy-Free", "High Fiber"];

  const handleFilterChange = (filter: string) => {
    setSelected(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  return (
    <div className="max-w-md">
      <FilterChips
        filters={filters}
        selectedFilters={selected}
        onFilterChange={handleFilterChange}
        onClearAll={() => setSelected([])}
      />
    </div>
  );
}
