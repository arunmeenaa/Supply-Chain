import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "VP of Supply Chain",
    company: "Global Manufacturing Corp",
    avatar: "/professional-woman-diverse.png",
    content:
      "This AI system helped us identify critical vulnerabilities we never knew existed. We've reduced supply chain disruptions by 65% in just 6 months.",
    rating: 5,
  },
  {
    name: "Michael Rodriguez",
    role: "Chief Risk Officer",
    company: "TechFlow Industries",
    avatar: "/professional-man.png",
    content:
      "The predictive analytics are game-changing. We now anticipate disruptions weeks in advance and have contingency plans ready.",
    rating: 5,
  },
  {
    name: "Dr. Emily Watson",
    role: "Operations Director",
    company: "MedSupply Solutions",
    avatar: "/professional-woman-doctor.png",
    content:
      "The scenario testing dashboard allowed us to stress-test our supply chain against various crisis situations. Invaluable for our industry.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how organizations worldwide are transforming their supply chain
            resilience with our AI-powered platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>

                <blockquote className="text-base leading-relaxed mb-6">
                  "{testimonial.content}"
                </blockquote>

                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                    />
                    <AvatarFallback>
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
