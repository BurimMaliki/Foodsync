import React from 'react';
import { X, ShoppingCart, Printer } from 'lucide-react';

export function Einkaufsliste({ wochenplan, onClose }) {
  const erstelleEinkaufsliste = () => {
    const zutatenMap = new Map();
    
    Object.values(wochenplan.tage).forEach(gerichte => {
      gerichte.forEach(gericht => {
        if (gericht.zutaten) {
          gericht.zutaten.forEach(zutat => {
            const key = zutat.name.toLowerCase();
            if (zutatenMap.has(key)) {
              const existing = zutatenMap.get(key);
              zutatenMap.set(key, {
                name: zutat.name,
                menge: existing.menge + zutat.menge,
                einheit: zutat.einheit,
                kategorie: zutat.kategorie
              });
            } else {
              zutatenMap.set(key, { ...zutat });
            }
          });
        }
      });
    });
    
    const kategorien = {};
    zutatenMap.forEach(zutat => {
      const kat = zutat.kategorie || 'Sonstiges';
      if (!kategorien[kat]) {
        kategorien[kat] = [];
      }
      kategorien[kat].push(zutat);
    });
    
    Object.keys(kategorien).forEach(kat => {
      kategorien[kat].sort((a, b) => a.name.localeCompare(b.name));
    });
    
    return kategorien;
  };

  const einkaufsliste = erstelleEinkaufsliste();
  const kategorieReihenfolge = ['Gemüse & Obst', 'Fleisch & Fisch', 'Milchprodukte', 'Getreide & Backwaren', 'Gewürze & Öle', 'Sonstiges'];

  const handleDrucken = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-emerald-900 text-white p-6 rounded-t-xl flex items-center justify-between print:hidden">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Einkaufsliste</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDrucken}
              className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 px-4 py-2 rounded-lg transition-colors"
            >
              <Printer className="w-5 h-5" />
              Drucken
            </button>
            <button onClick={onClose} className="p-2 hover:bg-emerald-800 rounded-lg transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {Object.keys(einkaufsliste).length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="w-16 h-16 text-stone-300 mx-auto mb-4" />
              <p className="text-stone-600">Keine Gerichte im Wochenplan. Füge erst Gerichte hinzu!</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 print:hidden">
                <p className="text-sm text-emerald-800">
                  Diese Liste enthält alle Zutaten für deinen Wochenplan. Mengen wurden automatisch zusammengefasst.
                </p>
              </div>

              <div className="hidden print:block mb-6">
                <h1 className="text-3xl font-bold text-emerald-900 mb-2">Einkaufsliste</h1>
                <p className="text-stone-600">FoodSync Wochenplan</p>
              </div>

              {kategorieReihenfolge.map(kategorie => {
                if (!einkaufsliste[kategorie] || einkaufsliste[kategorie].length === 0) return null;
                
                return (
                  <div key={kategorie} className="break-inside-avoid">
                    <h3 className="text-lg font-bold text-emerald-900 mb-3 pb-2 border-b-2 border-emerald-200">
                      {kategorie}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {einkaufsliste[kategorie].map((zutat, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2 bg-stone-50 rounded border border-stone-200">
                          <input type="checkbox" className="w-4 h-4 text-emerald-600 rounded" />
                          <span className="flex-1 text-stone-800">
                            <span className="font-semibold">{zutat.name}</span>
                            {' - '}
                            <span className="text-stone-600">{zutat.menge} {zutat.einheit}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-stone-100 p-4 rounded-b-xl border-t border-stone-200 print:hidden">
          <button
            onClick={onClose}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-medium transition-colors"
          >
            Schließen
          </button>
        </div>
      </div>
    </div>
  );
}