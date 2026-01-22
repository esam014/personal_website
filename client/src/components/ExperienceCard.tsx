import { Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ExperienceCardProps {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  badges?: string[];
}

export function ExperienceCard({ role, company, location, period, description, badges }: ExperienceCardProps) {
  return (
    <Card className="border-l-4 border-l-primary hover:shadow-lg transition-all duration-300">
      <CardHeader className="pb-3">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
          <div>
            <CardTitle className="text-xl font-bold font-heading">{role}</CardTitle>
            <p className="text-lg text-primary font-medium mt-1">{company}</p>
          </div>
          <div className="flex flex-col items-start md:items-end text-sm text-muted-foreground gap-1">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{period}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{location}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="list-disc list-outside ml-4 space-y-2 text-muted-foreground mb-4">
          {description.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        {badges && (
          <div className="flex flex-wrap gap-2 pt-2">
            {badges.map((badge) => (
              <Badge key={badge} variant="secondary" className="font-normal">
                {badge}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
