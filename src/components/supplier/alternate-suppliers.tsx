import { ExternalLink, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AlternateSuppliersProps {
  suppliers: Array<{
    name: string
    website: string
    reason: string
  }>
}

export function AlternateSuppliers({ suppliers }: AlternateSuppliersProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Alternative Suppliers
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {suppliers.map((supplier, index) => (
            <div key={index} className="border rounded-lg p-4 space-y-3">
              <div>
                <h4 className="font-semibold">{supplier.name}</h4>
                <a
                  href={`https://${supplier.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline flex items-center gap-1 text-sm"
                >
                  {supplier.website}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{supplier.reason}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
