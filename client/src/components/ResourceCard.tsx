import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

export interface Resource {
  id: string;
  name: string;
  type: "food-pantry" | "farmers-market" | "community-garden" | "meal-program";
  address: string;
  city: string;
  phone?: string;
  hours?: string;
  distance?: string;
}

const typeLabels: Record<Resource["type"], string> = {
  "food-pantry": "Food Pantry",
  "farmers-market": "Farmers Market",
  "community-garden": "Community Garden",
  "meal-program": "Meal Program",
};

const typeColors: Record<Resource["type"], string> = {
  "food-pantry": "bg-chart-1/10 text-chart-1",
  "farmers-market": "bg-chart-2/10 text-chart-2",
  "community-garden": "bg-chart-4/10 text-chart-4",
  "meal-program": "bg-chart-3/10 text-chart-3",
};

interface ResourceCardProps {
  resource: Resource;
  onClick?: () => void;
}

export default function ResourceCard({ resource, onClick }: ResourceCardProps) {
  const handleDirections = (e: React.MouseEvent) => {
    e.stopPropagation();
    const address = encodeURIComponent(`${resource.address}, ${resource.city}, PA`);
    window.open(`https://maps.google.com/maps?q=${address}`, "_blank");
  };

  const handleCall = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (resource.phone) {
      window.location.href = `tel:${resource.phone}`;
    }
  };

  return (
    <Card 
      className="p-4 hover-elevate cursor-pointer"
      onClick={onClick}
      data-testid={`card-resource-${resource.id}`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg text-foreground mb-1 line-clamp-1">
            {resource.name}
          </h3>
          <Badge className={`${typeColors[resource.type]} border-0`}>
            {typeLabels[resource.type]}
          </Badge>
        </div>
        {resource.distance && (
          <span className="text-sm text-muted-foreground whitespace-nowrap">
            {resource.distance}
          </span>
        )}
      </div>

      <div className="space-y-2 text-sm text-muted-foreground mb-4">
        <div className="flex items-start gap-2">
          <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{resource.address}, {resource.city}</span>
        </div>
        {resource.phone && (
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0" />
            <span>{resource.phone}</span>
          </div>
        )}
        {resource.hours && (
          <div className="flex items-start gap-2">
            <Clock className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{resource.hours}</span>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1 h-10"
          onClick={handleDirections}
          data-testid={`button-directions-${resource.id}`}
        >
          <MapPin className="h-4 w-4 mr-1" />
          Directions
        </Button>
        {resource.phone && (
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 h-10"
            onClick={handleCall}
            data-testid={`button-call-${resource.id}`}
          >
            <Phone className="h-4 w-4 mr-1" />
            Call
          </Button>
        )}
      </div>
    </Card>
  );
}
