import { useState } from "react";
import { Search, List, MapIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import FilterChips from "@/components/FilterChips";
import ResourceCard, { Resource } from "@/components/ResourceCard";

// todo: remove mock functionality
const allResources: Resource[] = [
  {
    id: "1",
    name: "Chester County Food Bank",
    type: "food-pantry",
    address: "650 Pennsylvania Drive",
    city: "Exton",
    phone: "(610) 873-5888",
    hours: "Mon-Fri 8am-4pm",
    distance: "0.5 mi",
  },
  {
    id: "2",
    name: "West Chester Food Cupboard",
    type: "food-pantry",
    address: "143 W Market Street",
    city: "West Chester",
    phone: "(610) 431-3598",
    hours: "Tue & Thu 10am-2pm",
    distance: "2.3 mi",
  },
  {
    id: "3",
    name: "Phoenixville Farmers Market",
    type: "farmers-market",
    address: "Bridge Street",
    city: "Phoenixville",
    hours: "Saturdays 9am-1pm (May-Nov)",
    distance: "4.1 mi",
  },
  {
    id: "4",
    name: "Kennett Square Farmers Market",
    type: "farmers-market",
    address: "Genesis Way",
    city: "Kennett Square",
    hours: "Fridays 3pm-6pm (June-Oct)",
    distance: "8.2 mi",
  },
  {
    id: "5",
    name: "Downingtown Area Senior Center",
    type: "meal-program",
    address: "979 E Lancaster Avenue",
    city: "Downingtown",
    phone: "(610) 269-3939",
    hours: "Lunch served Mon-Fri 11:30am",
    distance: "5.5 mi",
  },
  {
    id: "6",
    name: "Community Garden at Ludwigs",
    type: "community-garden",
    address: "Ludwig Corner Road",
    city: "Chester Springs",
    hours: "Open daylight hours",
    distance: "6.8 mi",
  },
  {
    id: "7",
    name: "Coatesville Area Emergency Pantry",
    type: "food-pantry",
    address: "742 E Lincoln Highway",
    city: "Coatesville",
    phone: "(610) 384-6811",
    hours: "Wed 5pm-7pm, Sat 10am-12pm",
    distance: "9.1 mi",
  },
  {
    id: "8",
    name: "Oxford Food Pantry",
    type: "food-pantry",
    address: "20 S Third Street",
    city: "Oxford",
    phone: "(610) 932-4476",
    hours: "Tue & Thu 9am-12pm",
    distance: "15.3 mi",
  },
];

const resourceTypes = [
  "Food Pantry",
  "Farmers Market",
  "Meal Program",
  "Community Garden",
];

const typeMapping: Record<string, Resource["type"]> = {
  "Food Pantry": "food-pantry",
  "Farmers Market": "farmers-market",
  "Meal Program": "meal-program",
  "Community Garden": "community-garden",
};

export default function Resources() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  const handleFilterChange = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const filteredResources = allResources.filter((resource) => {
    const matchesSearch =
      searchQuery === "" ||
      resource.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.city.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilters =
      selectedFilters.length === 0 ||
      selectedFilters.some(
        (filter) => typeMapping[filter] === resource.type
      );

    return matchesSearch && matchesFilters;
  });

  return (
    <div className="pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          <h1 className="text-3xl font-bold text-foreground">
            Food Resources
          </h1>
          <div className="flex gap-2">
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
              data-testid="button-view-list"
            >
              <List className="h-4 w-4 mr-1" />
              List
            </Button>
            <Button
              variant={viewMode === "map" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("map")}
              data-testid="button-view-map"
            >
              <MapIcon className="h-4 w-4 mr-1" />
              Map
            </Button>
          </div>
        </div>

        <p className="text-muted-foreground mb-6 leading-relaxed">
          Find food pantries, farmers markets, and other resources near you in
          Chester County, Pennsylvania.
        </p>

        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by name or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
              data-testid="input-resource-search"
            />
          </div>
        </div>

        <div className="mb-6">
          <FilterChips
            filters={resourceTypes}
            selectedFilters={selectedFilters}
            onFilterChange={handleFilterChange}
            onClearAll={() => setSelectedFilters([])}
          />
        </div>

        {viewMode === "map" ? (
          <div className="rounded-lg bg-accent h-64 md:h-96 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <MapIcon className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p className="text-lg font-medium">Map View Coming Soon</p>
              <p className="text-sm">
                Use the list view to find resources near you
              </p>
            </div>
          </div>
        ) : filteredResources.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-2">
              No resources found
            </p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                onClick={() => console.log("Resource clicked:", resource.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
