import React from 'react';
import { Instagram } from 'lucide-react';
import atelierImage from '../src/latelier.png';
import feedOne from '../src/Gemini_Generated_Image_5lk0w45lk0w45lk0.png';
import feedTwo from '../src/Gemini_Generated_Image_7jkboh7jkboh7jkb.png';
import feedThree from '../src/Gemini_Generated_Image_e35jvle35jvle35j.png';
import feedFour from '../src/Gemini_Generated_Image_inm7glinm7glinm7.png';

const About: React.FC = () => {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Image Section */}
          <div className="relative">
            <div className="aspect-w-3 aspect-h-4 rounded-lg overflow-hidden shadow-xl">
              <img
                src={atelierImage}
                alt="Barbara dans son atelier de création"
                className="object-cover w-full h-full"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-brand-cream p-6 rounded-lg shadow-lg border border-brand-gold hidden md:block">
              <p className="font-serif text-xl italic text-brand-dark">"La nature est ma plus grande inspiration."</p>
              <p className="text-right mt-2 text-sm font-bold text-brand-gold">— Barbara</p>
            </div>
          </div>

          {/* Content Section */}
          <div className="mt-12 lg:mt-0">
            <h2 className="text-3xl font-serif font-bold text-brand-dark sm:text-4xl mb-6">
              L'Art de la Résine & de la Nature
            </h2>
            <div className="prose prose-lg text-gray-500 space-y-6">
              <p>
                Bienvenue chez <strong>B.Barbaracreations</strong>. Tout a commencé par une fascination pour la beauté éphémère des fleurs et le désir de les immortaliser.
              </p>
              <p>
                Basée dans la magnifique région d'<strong>Occitanie</strong>, je crée des bijoux uniques qui capturent l'essence de la nature. Mon processus allie la transparence cristalline de la résine époxy à la noblesse de la feuille d'or 24 carats et à la délicatesse des fleurs séchées que je récolte ou sélectionne avec soin.
              </p>
              <p>
                Chaque pièce raconte une histoire : une promenade en forêt, un champ de lavande au soleil couchant, ou l'éclat d'une plume trouvée sur le chemin. Parce qu'ils sont faits main, mes bijoux ne sont jamais parfaitement identiques. Vous portez une création unique.
              </p>
              
              <h3 className="text-xl font-bold text-brand-dark mt-8 font-serif">Nos Matériaux</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Résine époxy de haute qualité, traitée anti-jaunissement.</li>
                <li>Acier inoxydable (hypoallergénique).</li>
                <li>Vraies fleurs séchées, plumes éthiques, paillettes fines.</li>
              </ul>
            </div>

            <div className="mt-10 flex items-center gap-4">
               <a 
                 href="https://instagram.com/bbarbaracreations" 
                 target="_blank" 
                 rel="noreferrer"
                 className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:shadow-lg transition-all"
               >
                 <Instagram size={20} />
                 <span>Suivez-nous sur Instagram</span>
               </a>
            </div>
          </div>
        </div>

        {/* Instagram Feed Simulation */}
        <div className="mt-24">
          <h3 className="text-2xl font-serif font-bold text-center mb-8">Les Dernières Créations @bbarbaracreations</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[feedOne, feedTwo, feedThree, feedFour].map((image, idx) => (
               <div key={idx} className="aspect-square overflow-hidden rounded-md hover:opacity-90 cursor-pointer transition-opacity">
                 <img src={image} alt="Création récente B.Barbaracreations" className="w-full h-full object-cover"/>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
