import Link from "next/link";
import { ArrowRight, Calendar, Layers3 } from "lucide-react";
import type { Project } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ProjectCardProps {
  item: Project;
}

export function ProjectCard({ item }: ProjectCardProps) {
  return (
    <Card className="transition hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(4,120,87,0.2)]">
      <CardHeader>
        <div className="mb-2 flex items-center justify-between">
          <Badge>{item.marketplace.toUpperCase()}</Badge>
          <Badge variant="secondary">{item.ratio}</Badge>
        </div>
        <CardTitle className="text-base">{item.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2 text-sm text-foreground/65">
          <div className="flex items-center gap-2">
            <Layers3 className="h-4 w-4" />
            {item.category}
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {formatDate(item.createdAt)}
          </div>
        </div>
        <Button asChild variant="secondary" className="w-full justify-between">
          <Link href={`/projects/${item.id}/generate`}>
            Продолжить
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
