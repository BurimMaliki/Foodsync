import { Gericht } from './Gericht';
import { MacroNutrients } from './MacroNutrients';

export class GerichteRepository {
  constructor() {
    this.gerichte = [
      new Gericht(
        'Hähnchenbrust mit Reis', 
        450, 
        new MacroNutrients(45, 50, 8), 
        [], 
        false,
        [
          { name: 'Hähnchenbrust', menge: 200, einheit: 'g', kategorie: 'Fleisch & Fisch' },
          { name: 'Reis', menge: 100, einheit: 'g', kategorie: 'Getreide & Backwaren' },
          { name: 'Brokkoli', menge: 150, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Olivenöl', menge: 1, einheit: 'EL', kategorie: 'Gewürze & Öle' }
        ]
      ),
      new Gericht(
        'Lachs mit Gemüse', 
        520, 
        new MacroNutrients(40, 30, 25), 
        ['Fisch'], 
        false,
        [
          { name: 'Lachsfilet', menge: 200, einheit: 'g', kategorie: 'Fleisch & Fisch' },
          { name: 'Zucchini', menge: 150, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Paprika', menge: 100, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Knoblauch', menge: 2, einheit: 'Zehen', kategorie: 'Gewürze & Öle' }
        ]
      ),
      new Gericht(
        'Vegetarisches Curry', 
        380, 
        new MacroNutrients(15, 60, 12), 
        [], 
        true,
        [
          { name: 'Kichererbsen', menge: 200, einheit: 'g', kategorie: 'Sonstiges' },
          { name: 'Kokosmilch', menge: 200, einheit: 'ml', kategorie: 'Milchprodukte' },
          { name: 'Curry-Paste', menge: 2, einheit: 'EL', kategorie: 'Gewürze & Öle' },
          { name: 'Zwiebeln', menge: 1, einheit: 'Stück', kategorie: 'Gemüse & Obst' },
          { name: 'Tomaten', menge: 2, einheit: 'Stück', kategorie: 'Gemüse & Obst' }
        ]
      ),
      new Gericht(
        'Rindersteack mit Kartoffeln', 
        580, 
        new MacroNutrients(50, 45, 22), 
        [], 
        false,
        [
          { name: 'Rindersteak', menge: 250, einheit: 'g', kategorie: 'Fleisch & Fisch' },
          { name: 'Kartoffeln', menge: 300, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Butter', menge: 20, einheit: 'g', kategorie: 'Milchprodukte' },
          { name: 'Rosmarin', menge: 1, einheit: 'TL', kategorie: 'Gewürze & Öle' }
        ]
      ),
      new Gericht(
        'Pasta Carbonara', 
        620, 
        new MacroNutrients(25, 75, 28), 
        ['Gluten', 'Laktose'], 
        false,
        [
          { name: 'Spaghetti', menge: 200, einheit: 'g', kategorie: 'Getreide & Backwaren' },
          { name: 'Speck', menge: 100, einheit: 'g', kategorie: 'Fleisch & Fisch' },
          { name: 'Eier', menge: 2, einheit: 'Stück', kategorie: 'Milchprodukte' },
          { name: 'Parmesan', menge: 50, einheit: 'g', kategorie: 'Milchprodukte' },
          { name: 'Pfeffer', menge: 1, einheit: 'Prise', kategorie: 'Gewürze & Öle' }
        ]
      ),
      new Gericht(
        'Thunfisch-Salat', 
        320, 
        new MacroNutrients(35, 15, 18), 
        ['Fisch'], 
        false,
        [
          { name: 'Thunfisch (Dose)', menge: 150, einheit: 'g', kategorie: 'Fleisch & Fisch' },
          { name: 'Eisbergsalat', menge: 100, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Gurke', menge: 100, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Tomaten', menge: 100, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Olivenöl', menge: 2, einheit: 'EL', kategorie: 'Gewürze & Öle' }
        ]
      ),
      new Gericht(
        'Quinoa Bowl', 
        420, 
        new MacroNutrients(18, 55, 15), 
        [], 
        true,
        [
          { name: 'Quinoa', menge: 80, einheit: 'g', kategorie: 'Getreide & Backwaren' },
          { name: 'Avocado', menge: 1, einheit: 'Stück', kategorie: 'Gemüse & Obst' },
          { name: 'Kirschtomaten', menge: 100, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Rucola', menge: 50, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Feta', menge: 50, einheit: 'g', kategorie: 'Milchprodukte' }
        ]
      ),
      new Gericht(
        'Hähnchen-Wrap', 
        480, 
        new MacroNutrients(38, 48, 16), 
        ['Gluten'], 
        false,
        [
          { name: 'Tortilla', menge: 2, einheit: 'Stück', kategorie: 'Getreide & Backwaren' },
          { name: 'Hähnchenbrust', menge: 150, einheit: 'g', kategorie: 'Fleisch & Fisch' },
          { name: 'Salat', menge: 50, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Tomate', menge: 1, einheit: 'Stück', kategorie: 'Gemüse & Obst' },
          { name: 'Joghurt-Sauce', menge: 50, einheit: 'g', kategorie: 'Milchprodukte' }
        ]
      ),
      new Gericht(
        'Tofu-Pfanne', 
        360, 
        new MacroNutrients(22, 35, 18), 
        ['Soja'], 
        true,
        [
          { name: 'Tofu', menge: 200, einheit: 'g', kategorie: 'Sonstiges' },
          { name: 'Sojasauce', menge: 2, einheit: 'EL', kategorie: 'Gewürze & Öle' },
          { name: 'Ingwer', menge: 1, einheit: 'Stück', kategorie: 'Gewürze & Öle' },
          { name: 'Pak Choi', menge: 150, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Sesamöl', menge: 1, einheit: 'EL', kategorie: 'Gewürze & Öle' }
        ]
      ),
      new Gericht(
        'Pulled Pork Burger', 
        680, 
        new MacroNutrients(42, 58, 32), 
        ['Gluten'], 
        false,
        [
          { name: 'Burger-Brötchen', menge: 2, einheit: 'Stück', kategorie: 'Getreide & Backwaren' },
          { name: 'Pulled Pork', menge: 200, einheit: 'g', kategorie: 'Fleisch & Fisch' },
          { name: 'Coleslaw', menge: 50, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'BBQ-Sauce', menge: 30, einheit: 'ml', kategorie: 'Gewürze & Öle' },
          { name: 'Essiggurken', menge: 3, einheit: 'Stück', kategorie: 'Gemüse & Obst' }
        ]
      ),
      new Gericht(
        'Gemüse-Lasagne', 
        450, 
        new MacroNutrients(20, 55, 18), 
        ['Laktose'], 
        true,
        [
          { name: 'Lasagne-Platten', menge: 250, einheit: 'g', kategorie: 'Getreide & Backwaren' },
          { name: 'Mozzarella', menge: 150, einheit: 'g', kategorie: 'Milchprodukte' },
          { name: 'Aubergine', menge: 200, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Zucchini', menge: 200, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Tomatensoße', menge: 400, einheit: 'ml', kategorie: 'Sonstiges' }
        ]
      ),
      new Gericht(
        'Linsen-Dal', 
        340, 
        new MacroNutrients(18, 52, 8), 
        [], 
        true,
        [
          { name: 'Rote Linsen', menge: 200, einheit: 'g', kategorie: 'Sonstiges' },
          { name: 'Kokosmilch', menge: 150, einheit: 'ml', kategorie: 'Milchprodukte' },
          { name: 'Kurkuma', menge: 1, einheit: 'TL', kategorie: 'Gewürze & Öle' },
          { name: 'Kreuzkümmel', menge: 1, einheit: 'TL', kategorie: 'Gewürze & Öle' },
          { name: 'Spinat', menge: 100, einheit: 'g', kategorie: 'Gemüse & Obst' }
        ]
      ),
      new Gericht(
        'Caprese-Salat', 
        280, 
        new MacroNutrients(12, 15, 20), 
        ['Laktose'], 
        true,
        [
          { name: 'Mozzarella', menge: 125, einheit: 'g', kategorie: 'Milchprodukte' },
          { name: 'Tomaten', menge: 200, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Basilikum', menge: 10, einheit: 'g', kategorie: 'Gewürze & Öle' },
          { name: 'Olivenöl', menge: 2, einheit: 'EL', kategorie: 'Gewürze & Öle' },
          { name: 'Balsamico', menge: 1, einheit: 'EL', kategorie: 'Gewürze & Öle' }
        ]
      ),
      new Gericht(
        'Veggie-Burger', 
        420, 
        new MacroNutrients(22, 48, 16), 
        [], 
        true,
        [
          { name: 'Veggie-Patty', menge: 150, einheit: 'g', kategorie: 'Sonstiges' },
          { name: 'Burger-Brötchen', menge: 1, einheit: 'Stück', kategorie: 'Getreide & Backwaren' },
          { name: 'Salat', menge: 30, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Tomate', menge: 1, einheit: 'Stück', kategorie: 'Gemüse & Obst' },
          { name: 'Senf', menge: 1, einheit: 'TL', kategorie: 'Gewürze & Öle' }
        ]
      ),
      new Gericht(
        'Ratatouille', 
        220, 
        new MacroNutrients(8, 30, 10), 
        [], 
        true,
        [
          { name: 'Aubergine', menge: 150, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Zucchini', menge: 150, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Paprika', menge: 100, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Tomaten', menge: 200, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Kräuter der Provence', menge: 1, einheit: 'TL', kategorie: 'Gewürze & Öle' }
        ]
      ),
      new Gericht(
        'Pilz-Risotto', 
        480, 
        new MacroNutrients(15, 65, 18), 
        ['Laktose'], 
        true,
        [
          { name: 'Risotto-Reis', menge: 100, einheit: 'g', kategorie: 'Getreide & Backwaren' },
          { name: 'Champignons', menge: 200, einheit: 'g', kategorie: 'Gemüse & Obst' },
          { name: 'Parmesan', menge: 40, einheit: 'g', kategorie: 'Milchprodukte' },
          { name: 'Weißwein', menge: 100, einheit: 'ml', kategorie: 'Sonstiges' },
          { name: 'Butter', menge: 20, einheit: 'g', kategorie: 'Milchprodukte' }
        ]
      ),
    ];
  }

  findePassende(profil) {
    return this.gerichte.filter(g => g.istGeeignet(profil));
  }

  addGericht(gericht) {
    this.gerichte.push(gericht);
  }
}