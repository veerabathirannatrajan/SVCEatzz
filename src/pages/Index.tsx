import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Utensils, ChefHat } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-secondary to-background">
      <div className="text-center space-y-8 p-8 animate-fade-in">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            SVCE Eatzz
          </h1>
          <p className="text-xl text-muted-foreground">
            Your Premium College Canteen Experience
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            onClick={() => navigate("/customer/auth")}
            className="btn-ripple bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Utensils className="mr-2 h-5 w-5" />
            Order Food
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            onClick={() => navigate("/worker/auth")}
            className="btn-ripple border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ChefHat className="mr-2 h-5 w-5" />
            Worker Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
