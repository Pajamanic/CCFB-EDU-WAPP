import { Card } from "@/components/ui/card";
import { LucideIcon, ArrowRight } from "lucide-react";

interface QuickNavCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  onClick?: () => void;
}

export default function QuickNavCard({ 
  title, 
  description, 
  icon: Icon,
  href,
  onClick 
}: QuickNavCardProps) {
  return (
    <Card 
      className="p-6 hover-elevate cursor-pointer group"
      onClick={onClick}
      data-testid={`card-nav-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg text-foreground mb-1 flex items-center gap-2">
            {title}
            <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </Card>
  );
}
