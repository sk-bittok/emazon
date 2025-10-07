/** biome-ignore-all lint/performance/noImgElement: <explanation> */
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-accent/20 to-secondary/30 py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <span>Trusted by 50,000+ customers</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                Timeless Style for
                <span className="block text-primary">Every Generation</span>
              </h1>
              <p className="text-lg text-muted-foreground text-pretty max-w-lg">
                Discover curated collections that celebrate individuality and
                craftsmanship.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products">
                <Button size="lg" className="group">
                  Explore Products
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
            <div className="flex items-center space-x-8 text-sm text-muted-foreground">
              <div>
                <div className="font-semibold text-foreground">
                  Free Shipping
                </div>
                <div>On orders over $199</div>
              </div>
              <div>
                <div className="font-semibold text-foreground">
                  Quality Guarantee
                </div>
                <div>On all products</div>
              </div>
              <div>
                <div className="font-semibold text-foreground">
                  24/7 Support
                </div>
                <div>Expert assistance</div>
              </div>
            </div>
          </div>

          {/* Right Content - Product Showcase */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1604671801908-6f0c6a092c05?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dd"
                alt="Premium Fashion Collection"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 bg-card border border-border/50 rounded-xl p-4 shadow-lg backdrop-blur-sm">
              <div className="text-sm font-semibold text-foreground">
                Latest Collection
              </div>
              <div className="text-xs text-muted-foreground">
                Fall/Winter 2025
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-card border border-border/50 rounded-xl p-4 shadow-lg backdrop-blur-sm">
              <div className="text-sm font-semibold text-foreground">
                Starting at
              </div>
              <div className="text-lg font-bold text-primary">$129</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
