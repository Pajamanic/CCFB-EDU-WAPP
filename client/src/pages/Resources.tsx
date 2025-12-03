import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, List, MapIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import FilterChips from "@/components/FilterChips";
import ResourceCard from "@/components/ResourceCard";
import type { Resource } from "@shared/schema";

const resourceTypes = [
  "Food Pantry",
  "Farmers Market",
  "Meal Program",
  "Community Garden",
];

const typeMapping: Record<string, string> = {
  "Food Pantry": "food-pantry",
  "Farmers Market": "farmers-market",
  "Meal Program": "meal-program",
  "Community Garden": "community-garden",
};

const reverseTypeMapping: Record<string, string> = {
  "food-pantry": "Food Pantry",
  "farmers-market": "Farmers Market",
  "meal-program": "Meal Program",
  "community-garden": "Community Garden",
};

export default function Resources() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  const buildQueryString = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("search", searchQuery);
    if (selectedFilters.length > 0) {
      const apiTypes = selectedFilters.map(f => typeMapping[f]).filter(Boolean);
      if (apiTypes.length > 0) params.set("type", apiTypes.join(","));
    }
    return params.toString();
  };

  const { data: resources, isLoading, error } = useQuery<Resource[]>({
    queryKey: ["/api/resources", searchQuery, selectedFilters],
    queryFn: async () => {
      const queryString = buildQueryString();
      const url = queryString ? `/api/resources?${queryString}` : "/api/resources";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch resources");
      return res.json();
    },
  });

  const handleFilterChange = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const ResourceCardSkeleton = () => (
    <div className="rounded-lg border bg-card p-4">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <Skeleton className="h-6 w-3/4 mb-2" />
          <Skeleton className="h-5 w-24" />
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-48" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-10 flex-1" />
        <Skeleton className="h-10 flex-1" />
      </div>
    </div>
  );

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
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-destructive text-lg mb-2">
              Unable to load resources
            </p>
            <p className="text-sm text-muted-foreground">
              Please try again later
            </p>
          </div>
        ) : isLoading ? (
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <ResourceCardSkeleton key={i} />
            ))}
          </div>
        ) : resources?.length === 0 ? (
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
            {resources?.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={{
                  id: resource.id,
                  name: resource.name,
                  type: resource.type as "food-pantry" | "farmers-market" | "community-garden" | "meal-program",
                  address: resource.address,
                  city: resource.city,
                  phone: resource.phone || undefined,
                  hours: resource.hours || undefined,
                }}
                onClick={() => console.log("Resource clicked:", resource.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
