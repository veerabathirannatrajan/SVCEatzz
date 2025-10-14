import { useState } from "react";
import { ChevronLeft, ChevronRight, Bike } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface MenuItem {
  id: string;
  name: string;
  description: string | null;
  price: number;
  original_price: number | null;
  image_url: string;
  preparation_time: number | null;
}

interface MenuCarouselProps {
  items: MenuItem[];
  onAddToCart: (item: MenuItem, size: string) => void;
}

const MenuCarousel = ({ items, onAddToCart }: MenuCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const itemsPerView = 3;
  const maxIndex = Math.max(0, items.length - itemsPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleSizeSelect = (itemId: string, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [itemId]: size }));
  };

  const handleOrderNow = (item: MenuItem) => {
    const size = selectedSizes[item.id] || "medium";
    onAddToCart(item, size);
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No items available in this category</p>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={prevSlide}
          disabled={currentIndex === 0}
          className="shrink-0"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div className="overflow-hidden flex-1">
          <div
            className="flex gap-4 transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {items.map((item) => (
              <Card
                key={item.id}
                className="shrink-0 w-[calc(33.333%-1rem)] bg-card border-border overflow-hidden card-hover"
                style={{ minWidth: `calc(${100 / itemsPerView}% - 1rem)` }}
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  {item.original_price && (
                    <Badge className="absolute top-2 right-2 bg-destructive">
                      {Math.round(((item.original_price - item.price) / item.original_price) * 100)}% OFF
                    </Badge>
                  )}
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    {item.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Bike className="h-4 w-4" />
                    <span>{item.preparation_time || 20} Min</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">
                      ₹{item.price.toFixed(2)}
                    </span>
                    {item.original_price && (
                      <span className="text-sm line-through text-muted-foreground">
                        ₹{item.original_price.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {["small", "medium", "big"].map((size) => (
                      <Button
                        key={size}
                        variant={selectedSizes[item.id] === size ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleSizeSelect(item.id, size)}
                        className="flex-1 capitalize"
                      >
                        {size}
                      </Button>
                    ))}
                  </div>

                  <Button
                    className="w-full btn-ripple bg-primary hover:bg-primary/90"
                    onClick={() => handleOrderNow(item)}
                  >
                    ORDER NOW
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={nextSlide}
          disabled={currentIndex >= maxIndex}
          className="shrink-0"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default MenuCarousel;
