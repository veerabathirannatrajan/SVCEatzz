import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Utensils, ChefHat, Coffee, Pizza, Zap, Heart, Star, Clock } from "lucide-react";
import { useState, useEffect } from "react";

const Index = () => {
  const navigate = useNavigate();
  const [currentQuote, setCurrentQuote] = useState(0);
  
  const quotes = [
    "SVCE's Own Way to Eat, Chill & Repeat!",
    "SVCE Eatzz — Your Hunger Hub on Campus.",
    "Where Every Bite Tells a Story!",
    "Fuel Your Dreams, Feed Your Soul!",
    "Taste the Campus, Feel the Vibe!"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 animate-bounce delay-100">
          <Coffee className="h-8 w-8 text-orange-300 opacity-60" />
        </div>
        <div className="absolute top-40 right-20 animate-bounce delay-300">
          <Pizza className="h-10 w-10 text-orange-400 opacity-50" />
        </div>
        <div className="absolute bottom-40 left-20 animate-bounce delay-500">
          <Utensils className="h-6 w-6 text-orange-300 opacity-70" />
        </div>
        <div className="absolute bottom-20 right-10 animate-bounce delay-700">
          <Star className="h-7 w-7 text-orange-400 opacity-60" />
        </div>
        <div className="absolute top-60 left-1/2 animate-bounce delay-200">
          <Heart className="h-5 w-5 text-red-400 opacity-50" />
        </div>
        <div className="absolute bottom-60 right-1/3 animate-bounce delay-600">
          <Zap className="h-6 w-6 text-yellow-400 opacity-60" />
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
        {/* Logo Section */}
        <div className="mb-8 animate-fade-in">
          <div className="bg-gradient-to-r from-orange-600 to-orange-800 rounded-full p-8 shadow-2xl mb-6 animate-pulse">
            <div className="text-center">
              {/* Food Icons */}
              <div className="flex justify-center space-x-4 mb-4">
                <div className="bg-white rounded-full p-2 animate-bounce delay-100">
                  <Coffee className="h-6 w-6 text-orange-600" />
                </div>
                <div className="bg-white rounded-full p-2 animate-bounce delay-200">
                  <Pizza className="h-6 w-6 text-orange-600" />
                </div>
                <div className="bg-white rounded-full p-2 animate-bounce delay-300">
                  <Utensils className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              
              {/* SVCE EATZZ Text */}
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 animate-fade-in font-sans">
                SVCE
              </h1>
              <h2 className="text-3xl md:text-5xl font-bold text-white animate-fade-in font-sans">
                EATZZ
              </h2>
              
              {/* Decorative dots */}
              <div className="flex justify-center space-x-2 mt-4">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-100"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-200"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Quote */}
        <div className="text-center mb-12 max-w-4xl">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-orange-200">
            <h3 className="text-2xl md:text-4xl font-bold text-orange-800 mb-4 animate-fade-in font-sans">
              {quotes[currentQuote]}
            </h3>
            <p className="text-lg text-orange-600 animate-fade-in font-sans">
              Your Premium College Canteen Experience
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-orange-200 text-center animate-fade-in hover:scale-105 transition-transform">
            <Clock className="h-8 w-8 text-orange-600 mx-auto mb-3" />
            <h4 className="font-bold text-orange-800 mb-2 font-sans">Fast Delivery</h4>
            <p className="text-orange-600 text-sm font-sans">Quick and fresh meals delivered to your doorstep</p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-orange-200 text-center animate-fade-in hover:scale-105 transition-transform delay-100">
            <Star className="h-8 w-8 text-orange-600 mx-auto mb-3" />
            <h4 className="font-bold text-orange-800 mb-2 font-sans">Premium Quality</h4>
            <p className="text-orange-600 text-sm font-sans">Fresh ingredients and delicious recipes</p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-orange-200 text-center animate-fade-in hover:scale-105 transition-transform delay-200">
            <Heart className="h-8 w-8 text-orange-600 mx-auto mb-3" />
            <h4 className="font-bold text-orange-800 mb-2 font-sans">Made with Love</h4>
            <p className="text-orange-600 text-sm font-sans">Every dish prepared with care and passion</p>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in">
          <Button 
            size="lg"
            onClick={() => navigate("/customer/auth")}
            className="btn-ripple bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-8 py-4 text-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 font-sans"
          >
            <Utensils className="mr-3 h-6 w-6" />
            Order Food Now
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            onClick={() => navigate("/worker/auth")}
            className="btn-ripple border-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white px-8 py-4 text-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 font-sans"
          >
            <ChefHat className="mr-3 h-6 w-6" />
            Worker Login
          </Button>
        </div>

        {/* Bottom decorative elements */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse"></div>
            <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse delay-100"></div>
            <div className="w-3 h-3 bg-orange-600 rounded-full animate-pulse delay-200"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
