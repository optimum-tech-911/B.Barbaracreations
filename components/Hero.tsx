import React from 'react';
import { Page } from '../types';
import { ArrowRight } from 'lucide-react';
import heroImage from '../src/Gemini_Generated_Image_mlc8xcmlc8xcmlc8.png';

interface HeroProps {
  setPage: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ setPage }) => {
  return (
    <div className="relative bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-brand-cream sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <svg
            className="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-brand-cream transform translate-x-1/2"
            fill="currentColor"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="50,0 100,0 50,100 0,100" />
          </svg>

          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-serif font-bold text-brand-dark sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Bijoux Uniques</span>{' '}
                <span className="block text-brand-gold xl:inline">Faits Main en France</span>
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 font-sans">
                Découvrez la magie de la résine, de la feuille d'or et des fleurs séchées. Chaque pièce est une œuvre d'art unique, créée avec passion en Occitanie.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <button
                    onClick={() => setPage(Page.SHOP)}
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-sm text-white bg-brand-gold hover:bg-yellow-600 md:py-4 md:text-lg transition-all"
                  >
                    Voir la Collection
                  </button>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <button
                    onClick={() => setPage(Page.ABOUT)}
                    className="w-full flex items-center justify-center px-8 py-3 border border-brand-gold text-base font-medium rounded-sm text-brand-gold bg-transparent hover:bg-brand-rose/20 md:py-4 md:text-lg transition-all"
                  >
                    Notre Histoire
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
          src={heroImage}
          alt="Collection Barbara Creations"
        />
        <div className="absolute inset-0 bg-brand-gold/10 mix-blend-multiply lg:bg-transparent"></div>
      </div>
      
      {/* Trust Indicators */}
      <div className="bg-white border-y border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="flex items-center justify-center gap-2 text-gray-600">
             <span className="font-serif text-xl text-brand-gold">01.</span>
             <span className="uppercase tracking-wider text-xs font-bold">Fait Main en Occitanie</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-gray-600">
             <span className="font-serif text-xl text-brand-gold">02.</span>
             <span className="uppercase tracking-wider text-xs font-bold">Expédition Internationale</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-gray-600">
             <span className="font-serif text-xl text-brand-gold">03.</span>
             <span className="uppercase tracking-wider text-xs font-bold">Pièces Uniques</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
