import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DecorativeBlobs, DecorativeRings, DecorativeCorners, DecorativeLines } from "@/components/DecorativeElements";
import charlieImg from "@/assets/charlie.png";
import catherineImg from "@/assets/catherine.png";
import zoeImg from "@/assets/zoe.png";
import zhiyanImg from "@/assets/zhiyan.png";
import lilyImg from "@/assets/lily.png";
import kateImg from "@/assets/kate.png";

const Captains = () => {
  const captains = [
    {
      name: "Manda He",
      role: "Co-Captain",
      image: charlieImg,
      description: "[manda desc]",
    },
    {
      name: "Lily Lin",
      role: "Co-Captain",
      image: catherineImg,
      description: "[lily desc]",
    },
  ];

  const managers = [
    {
      name: "Aliou Bah",
      role: "Code Lead",
      image: zoeImg,
      description: "[aliou desc]",
    },
    {
      name: "name here",
      role: "role here",
      image: zhiyanImg,
      description: "[desc here]",
    },
    {
      name: "name here",
      role: "role here",
      image: zhiyanImg,
      description: "[desc here]",
    },
    {
      name: "name here",
      role: "role here",
      image: zhiyanImg,
      description: "[desc here]",
    },
    {
      name: "name here",
      role: "role here",
      image: zhiyanImg,
      description: "[desc here]",
    },
    {
      name: "name here",
      role: "role here",
      image: zhiyanImg,
      description: "[desc here]",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-colorful-intense overflow-hidden">
        <DecorativeBlobs variant="intense" />
        <DecorativeRings />
        <DecorativeCorners />
        <DecorativeLines />
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-dots opacity-20" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4 animate-fade-in">
              Leadership Team
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 animate-fade-in">
              Our Leadership
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in">
              Meet the dedicated leaders guiding our team to excellence
            </p>
          </div>
        </div>
      </section>

      {/* Captains Section */}
      <section className="py-16 bg-colorful relative overflow-hidden">
        <DecorativeBlobs variant="purple" />
        <DecorativeRings />
        <DecorativeCorners />
        <DecorativeLines />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-grid-dense opacity-15" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <div className="h-1 w-16 bg-primary rounded-full"></div>
              <h2 className="text-3xl font-bold text-foreground">Team Captains</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {captains.map((captain, index) => (
                <Card 
                  key={index}
                  className="group border border-border/60 hover:border-primary/40 transition-all duration-300 hover:shadow-card-hover bg-card/80 backdrop-blur-sm animate-fade-in overflow-hidden relative flex flex-col h-full"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-gold/5 rounded-full translate-y-1/2 -translate-x-1/2 group-hover:bg-gold/10 transition-colors" />
                  <CardHeader className="space-y-4 relative">
                    <div className="flex items-center gap-4">
                      <div className="h-20 w-20 rounded-xl overflow-hidden flex-shrink-0 ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all">
                        <img 
                          src={captain.image} 
                          alt={captain.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="text-left flex-1">
                        <CardTitle className="text-xl text-foreground mb-1">{captain.name}</CardTitle>
                        <p className="text-primary font-semibold text-sm">{captain.role}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-muted-foreground leading-relaxed flex-1">
                      {captain.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Board Section */}
      <section className="py-16 bg-colorful-intense relative overflow-hidden">
        <DecorativeBlobs variant="gold" />
        <DecorativeRings />
        <DecorativeCorners />
        <DecorativeLines />
        {/* Subtle dots pattern */}
        <div className="absolute inset-0 bg-dots-dense opacity-15" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <div className="h-1 w-16 bg-gold rounded-full"></div>
              <h2 className="text-3xl font-bold text-foreground">The Board</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {managers.map((manager, index) => (
                <Card 
                  key={index}
                  className="group border border-border/60 hover:border-gold/40 transition-all duration-300 hover:shadow-gold bg-card/80 backdrop-blur-sm animate-fade-in overflow-hidden relative flex flex-col h-full"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-gold/10 transition-colors" />
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
                  <CardHeader className="space-y-4 relative">
                    <div className="flex items-center gap-4">
                      <div className="h-20 w-20 rounded-xl overflow-hidden flex-shrink-0 ring-2 ring-gold/20 group-hover:ring-gold/40 transition-all">
                        <img 
                          src={manager.image} 
                          alt={manager.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="text-left flex-1">
                        <CardTitle className="text-xl text-foreground mb-1">{manager.name}</CardTitle>
                        <p className="text-gold-dark font-semibold text-sm">{manager.role}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-muted-foreground leading-relaxed flex-1">
                      {manager.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Captains;
