import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
}

export function ProjectCard({ title, description, tags, repoUrl, demoUrl, imageUrl }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden flex flex-col h-full hover:shadow-xl transition-shadow duration-300 group">
      {imageUrl && (
        <div className="h-48 overflow-hidden bg-muted">
          {/* Use Unsplash source directly if provided, or fallback */}
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-heading text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground mb-4">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="pt-0 gap-3">
        {repoUrl && (
          <Button variant="outline" size="sm" asChild className="gap-2 w-full">
            <a href={repoUrl} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4" /> Code
            </a>
          </Button>
        )}
        {demoUrl && (
          <Button size="sm" asChild className="gap-2 w-full">
            <a href={demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4" /> Live Demo
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
