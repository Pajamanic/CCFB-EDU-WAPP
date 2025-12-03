import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Resource } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Clock } from "lucide-react";

/* =============================================================================
   RESOURCE MAP COMPONENT
   
   This component displays an interactive Leaflet map with markers for each
   food resource location. It uses the same data as the list view.
   
   DATA SOURCE:
   - Resources come from the parent component (Resources.tsx) via props
   - The same React Query data and filters apply to both list and map views
   - When filters change in Resources.tsx, the filtered data is passed here
   
   FILTER INTERACTION:
   - The map only displays markers for resources in the `resources` prop
   - When user applies filters (Food Pantry, Farmers Market, etc.), the parent
     component filters the data and passes only matching resources to this map
   - Search and type filters work identically to the list view
   
   MAP CONFIGURATION:
   - Default center: Chester County, PA (39.9778, -75.6024)
   - Default zoom: 11 (shows the county area)
   - To change default location, modify CHESTER_COUNTY_CENTER below
   ============================================================================= */

/* -----------------------------------------------------------------------------
   DEFAULT MAP CENTER AND ZOOM
   Change these values to adjust the initial map view
   ----------------------------------------------------------------------------- */
const CHESTER_COUNTY_CENTER: [number, number] = [39.9778, -75.6024];
const DEFAULT_ZOOM = 11;

/* -----------------------------------------------------------------------------
   MARKER ICONS
   Custom colored markers for different resource types
   ----------------------------------------------------------------------------- */
const createIcon = (color: string) => {
  return L.divIcon({
    className: "custom-marker",
    html: `
      <div style="
        background-color: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <div style="
          width: 10px;
          height: 10px;
          background: white;
          border-radius: 50%;
          transform: rotate(45deg);
        "></div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const markerIcons: Record<string, L.DivIcon> = {
  "food-pantry": createIcon("#16a34a"),      // Green
  "farmers-market": createIcon("#f59e0b"),   // Amber
  "community-garden": createIcon("#22c55e"), // Light green
  "meal-program": createIcon("#3b82f6"),     // Blue
};

const typeLabels: Record<string, string> = {
  "food-pantry": "Food Pantry",
  "farmers-market": "Farmers Market",
  "community-garden": "Community Garden",
  "meal-program": "Meal Program",
};

const typeBadgeColors: Record<string, string> = {
  "food-pantry": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  "farmers-market": "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  "community-garden": "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
  "meal-program": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
};

interface ResourceMapProps {
  resources: Resource[];
  isLoading?: boolean;
}

export default function ResourceMap({ resources, isLoading }: ResourceMapProps) {
  /* Filter resources that have valid coordinates */
  const resourcesWithCoords = resources.filter(
    (r) => r.latitude && r.longitude
  );

  if (isLoading) {
    return (
      <div 
        className="rounded-lg bg-muted h-[400px] md:h-[500px] flex items-center justify-center"
        data-testid="map-loading"
      >
        <div className="text-center text-muted-foreground">
          <div className="animate-pulse">
            <MapPin className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="text-lg font-medium">Loading map...</p>
          </div>
        </div>
      </div>
    );
  }

  if (resourcesWithCoords.length === 0) {
    return (
      <div 
        className="rounded-lg bg-muted h-[400px] md:h-[500px] flex items-center justify-center"
        data-testid="map-no-resources"
      >
        <div className="text-center text-muted-foreground px-4">
          <MapPin className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p className="text-lg font-medium">No locations to display</p>
          <p className="text-sm mt-1">
            Try adjusting your search or filters to see resources on the map
          </p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="rounded-lg overflow-hidden h-[400px] md:h-[500px] border"
      data-testid="resource-map"
    >
      {/* 
        MapContainer requires a fixed height and renders the Leaflet map.
        The map is centered on Chester County, PA with zoom level 11.
      */}
      <MapContainer
        center={CHESTER_COUNTY_CENTER}
        zoom={DEFAULT_ZOOM}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
        className="z-0"
      >
        {/* OpenStreetMap tiles - free and no API key required */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* 
          MARKERS:
          Each marker represents a resource location. When clicked/tapped,
          a popup appears with the resource details.
        */}
        {resourcesWithCoords.map((resource) => (
          <Marker
            key={resource.id}
            position={[
              parseFloat(resource.latitude!),
              parseFloat(resource.longitude!),
            ]}
            icon={markerIcons[resource.type] || markerIcons["food-pantry"]}
          >
            {/* Popup content when marker is clicked */}
            <Popup>
              <div className="min-w-[200px] max-w-[280px]" data-testid={`popup-${resource.id}`}>
                <h3 className="font-semibold text-foreground text-base mb-1">
                  {resource.name}
                </h3>
                <Badge 
                  variant="secondary" 
                  className={`mb-2 text-xs ${typeBadgeColors[resource.type] || ""}`}
                >
                  {typeLabels[resource.type] || resource.type}
                </Badge>
                
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-start gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>
                      {resource.address}, {resource.city}
                    </span>
                  </div>
                  
                  {resource.phone && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4 shrink-0" />
                      <a 
                        href={`tel:${resource.phone.replace(/\D/g, '')}`}
                        className="text-primary hover:underline"
                      >
                        {resource.phone}
                      </a>
                    </div>
                  )}
                  
                  {resource.hours && (
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{resource.hours}</span>
                    </div>
                  )}
                </div>
                
                {/* Get directions link */}
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                    `${resource.address}, ${resource.city}, PA`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-sm font-medium text-primary hover:underline"
                >
                  Get Directions
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
