import React from 'react';
import { Instagram, Facebook, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <span className="font-serif text-2xl font-bold tracking-tighter text-brand-gold">B.Barbaracreations</span>
            <p className="mt-4 text-gray-400 text-sm max-w-xs">
              Bijoux uniques en résine, feuille d'or et fleurs séchées.
              <br />Fait main en France, Occitanie.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-brand-gold tracking-wider uppercase">Service Client</h3>
            <ul className="mt-4 space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Livraison & Retours</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Guide d'entretien</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mentions Légales</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-brand-gold tracking-wider uppercase">Restons connectés</h3>
            <div className="flex space-x-6 mt-4">
              <a href="https://instagram.com/bbarbaracreations" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">Instagram</span>
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">Facebook</span>
                <Facebook size={24} />
              </a>
              <a href="mailto:contact@bbarbara.com" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">Email</span>
                <Mail size={24} />
              </a>
            </div>
            <div className="mt-8">
               <p className="text-xs text-gray-500">Paiement sécurisé</p>
               <div className="flex gap-2 mt-2 grayscale opacity-50">
                 <div className="h-6 w-10 bg-gray-700 rounded"></div>
                 <div className="h-6 w-10 bg-gray-700 rounded"></div>
                 <div className="h-6 w-10 bg-gray-700 rounded"></div>
               </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center">
          <p className="text-xs text-gray-500">&copy; 2025 B.Barbaracreations. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
