import { ExternalLink, MapPin, Building2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface SupplierHeaderProps {
  supplier: {
    name: string
    website: string
    industry: string
    hqLocation: string
    summary: string
  }
}

export function SupplierHeader({ supplier }: SupplierHeaderProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-2xl">{supplier.name}</CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <a
                href={`https://${supplier.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline flex items-center gap-1"
              >
                {supplier.website}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
          <Badge variant="secondary" className="w-fit">
            <Building2 className="h-3 w-3 mr-1" />
            {supplier.industry}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span className="text-sm">{supplier.hqLocation}</span>
        </div>
        <p className="text-sm leading-relaxed">{supplier.summary}</p>
      </CardContent>
    </Card>
  )
}
