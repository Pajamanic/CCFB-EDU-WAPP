import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

interface FilterChipsProps {
  filters: string[];
  selectedFilters: string[];
  onFilterChange: (filter: string) => void;
  onClearAll?: () => void;
}

export default function FilterChips({ 
  filters, 
  selectedFilters, 
  onFilterChange,
  onClearAll 
}: FilterChipsProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x">
      {selectedFilters.length > 0 && onClearAll && (
        <button
          onClick={onClearAll}
          className="flex items-center gap-1 px-3 py-2 text-sm text-muted-foreground hover:text-foreground shrink-0"
          data-testid="button-clear-filters"
        >
          <X className="h-4 w-4" />
          Clear
        </button>
      )}
      {filters.map((filter) => {
        const isSelected = selectedFilters.includes(filter);
        return (
          <Badge
            key={filter}
            variant={isSelected ? "default" : "outline"}
            className={`shrink-0 cursor-pointer h-9 px-4 text-sm snap-start ${
              isSelected 
                ? "bg-primary text-primary-foreground" 
                : "bg-background hover:bg-accent"
            }`}
            onClick={() => onFilterChange(filter)}
            data-testid={`filter-${filter.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {filter}
          </Badge>
        );
      })}
    </div>
  );
}
