import React, { useEffect, useRef } from 'react';
import { MARKET_EVENTS } from '../constants';
import * as d3 from 'd3';
import { MapPin, Calendar } from 'lucide-react';

const Markets: React.FC = () => {
  const d3Container = useRef<SVGSVGElement | null>(null);

  // Simple D3 Visualization to show "Events Map" abstractly
  useEffect(() => {
    if (d3Container.current) {
      const svg = d3.select(d3Container.current);
      svg.selectAll("*").remove();

      const width = 400;
      const height = 300;
      
      // Draw a simplified map background (abstract)
      svg.append("rect")
         .attr("width", width)
         .attr("height", height)
         .attr("fill", "#F9F7F2")
         .attr("rx", 10);

      // Create distinct nodes for locations
      const nodes = MARKET_EVENTS.map((event, i) => ({
         ...event,
         x: 100 + (i * 100), // Simple layout logic
         y: 150 + (Math.random() * 50 - 25)
      }));

      // Draw connections
      svg.selectAll("line")
         .data(nodes.slice(0, -1))
         .enter()
         .append("line")
         .attr("x1", (d, i) => d.x)
         .attr("y1", (d, i) => d.y)
         .attr("x2", (d, i) => nodes[i+1].x)
         .attr("y2", (d, i) => nodes[i+1].y)
         .attr("stroke", "#D4AF37")
         .attr("stroke-width", 2)
         .attr("stroke-dasharray", "5,5");

      // Draw points
      svg.selectAll("circle")
         .data(nodes)
         .enter()
         .append("circle")
         .attr("cx", d => d.x)
         .attr("cy", d => d.y)
         .attr("r", 8)
         .attr("fill", "#1A1A1A")
         .attr("stroke", "#D4AF37")
         .attr("stroke-width", 2);

      // Add labels
      svg.selectAll("text")
         .data(nodes)
         .enter()
         .append("text")
         .attr("x", d => d.x)
         .attr("y", d => d.y - 15)
         .text(d => d.location.split(',')[0])
         .attr("text-anchor", "middle")
         .attr("font-size", "10px")
         .attr("fill", "#555")
         .attr("font-family", "sans-serif");
    }
  }, []);

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-brand-dark">Où Nous Trouver ?</h2>
          <p className="mt-4 text-gray-500">
            Retrouvez B.Barbaracreations dans les boutiques locales et sur les marchés artisanaux en Occitanie.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Event List */}
          <div className="space-y-6">
            {MARKET_EVENTS.map((event) => (
              <div key={event.id} className="bg-brand-cream p-6 rounded-lg border-l-4 border-brand-gold shadow-sm hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-brand-dark mb-2">{event.name}</h3>
                <div className="flex items-center text-gray-600 mb-1">
                  <MapPin size={18} className="mr-2 text-brand-gold" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <Calendar size={16} className="mr-2" />
                  <span>{event.date}</span>
                </div>
              </div>
            ))}
            
            <div className="bg-white p-6 border border-gray-200 rounded-lg mt-8">
              <h4 className="font-bold text-lg mb-2">Vous organisez un événement ?</h4>
              <p className="text-gray-600 text-sm mb-4">
                Nous sommes toujours ravis de participer à des marchés de créateurs de qualité. Contactez-nous pour toute proposition.
              </p>
              <button className="text-brand-gold font-bold hover:underline">Nous Contacter &rarr;</button>
            </div>
          </div>

          {/* Abstract Map Visualization */}
          <div className="flex flex-col items-center justify-center bg-brand-cream/30 p-8 rounded-xl">
            <h3 className="text-lg font-serif font-bold text-gray-400 mb-4 uppercase tracking-widest">Occitanie Tour</h3>
            <svg ref={d3Container} width="400" height="300" className="overflow-visible"></svg>
            <p className="mt-4 text-xs text-gray-400 italic">Visualisation simplifiée des lieux d'exposition</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Markets;