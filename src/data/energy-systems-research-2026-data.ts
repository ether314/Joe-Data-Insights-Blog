/**
 * Energy systems, 2024. Built December 23, 2026.
 * Primary energy and electricity shares: Our World in Data energy dataset
 * (from the Energy Institute and Ember); primary energy uses the substitution method.
 * Import dependence: Eurostat for the EU, Germany and France (share of gross
 * available energy); World Bank EG.IMP.CONS.ZS for the rest (net imports as a
 * share of energy use). Negative means net exporter.
 */

export const SYSTEMS = [
  {
    "name": "World",
    "primaryEj": 636.3,
    "Oil": 31.5,
    "Gas": 23.6,
    "Coal": 26.2,
    "Nuclear": 3.9,
    "Hydro": 6.2,
    "Other renewables": 8.6,
    "primaryFossil": 81.3,
    "powerFossil": 59.1,
    "powerNuclear": 9.0,
    "importDependence": null
  },
  {
    "name": "China",
    "primaryEj": 176.4,
    "Oil": 18.5,
    "Gas": 9.0,
    "Coal": 52.8,
    "Nuclear": 2.3,
    "Hydro": 6.8,
    "Other renewables": 10.7,
    "primaryFossil": 80.3,
    "powerFossil": 61.8,
    "powerNuclear": 4.5,
    "importDependence": 24.0
  },
  {
    "name": "United States",
    "primaryEj": 95.5,
    "Oil": 37.8,
    "Gas": 34.2,
    "Coal": 8.3,
    "Nuclear": 7.6,
    "Hydro": 2.2,
    "Other renewables": 9.8,
    "primaryFossil": 80.3,
    "powerFossil": 58.1,
    "powerNuclear": 17.8,
    "importDependence": -9.8
  },
  {
    "name": "EU-27",
    "primaryEj": 57.2,
    "Oil": 38.7,
    "Gas": 20.6,
    "Coal": 8.3,
    "Nuclear": 10.1,
    "Hydro": 5.7,
    "Other renewables": 16.6,
    "primaryFossil": 67.6,
    "powerFossil": 28.6,
    "powerNuclear": 23.4,
    "importDependence": 56.8
  },
  {
    "name": "India",
    "primaryEj": 40.8,
    "Oil": 26.9,
    "Gas": 6.2,
    "Coal": 56.6,
    "Nuclear": 1.2,
    "Hydro": 3.4,
    "Other renewables": 5.8,
    "primaryFossil": 89.7,
    "powerFossil": 77.5,
    "powerNuclear": 2.7,
    "importDependence": 36.0
  },
  {
    "name": "Japan",
    "primaryEj": 17.3,
    "Oil": 37.4,
    "Gas": 19.1,
    "Coal": 26.4,
    "Nuclear": 4.3,
    "Hydro": 4.1,
    "Other renewables": 8.6,
    "primaryFossil": 83.0,
    "powerFossil": 68.7,
    "powerNuclear": 8.4,
    "importDependence": 87.3
  },
  {
    "name": "South Korea",
    "primaryEj": 13.0,
    "Oil": 42.8,
    "Gas": 17.7,
    "Coal": 22.0,
    "Nuclear": 12.8,
    "Hydro": 0.3,
    "Other renewables": 4.5,
    "primaryFossil": 82.5,
    "powerFossil": 60.1,
    "powerNuclear": 30.2,
    "importDependence": 83.2
  },
  {
    "name": "Russia",
    "primaryEj": 32.6,
    "Oil": 23.6,
    "Gas": 53.0,
    "Coal": 11.6,
    "Nuclear": 5.8,
    "Hydro": 5.7,
    "Other renewables": 0.3,
    "primaryFossil": 88.2,
    "powerFossil": 64.1,
    "powerNuclear": 17.8,
    "importDependence": -70.7
  },
  {
    "name": "Saudi Arabia",
    "primaryEj": 11.8,
    "Oil": 62.3,
    "Gas": 36.9,
    "Coal": 0.1,
    "Nuclear": 0.0,
    "Hydro": 0.0,
    "Other renewables": 0.7,
    "primaryFossil": 99.3,
    "powerFossil": 97.8,
    "powerNuclear": 0.0,
    "importDependence": -151.4
  },
  {
    "name": "Brazil",
    "primaryEj": 14.1,
    "Oil": 37.3,
    "Gas": 8.2,
    "Coal": 3.9,
    "Nuclear": 1.0,
    "Hydro": 26.3,
    "Other renewables": 23.3,
    "primaryFossil": 49.4,
    "powerFossil": 10.6,
    "powerNuclear": 2.1,
    "importDependence": -10.8
  },
  {
    "name": "Canada",
    "primaryEj": 14.0,
    "Oil": 31.6,
    "Gas": 33.6,
    "Coal": 2.1,
    "Nuclear": 5.5,
    "Hydro": 21.9,
    "Other renewables": 5.3,
    "primaryFossil": 67.4,
    "powerFossil": 22.3,
    "powerNuclear": 13.4,
    "importDependence": -95.0
  },
  {
    "name": "Australia",
    "primaryEj": 6.0,
    "Oil": 37.4,
    "Gas": 22.3,
    "Coal": 25.5,
    "Nuclear": 0.0,
    "Hydro": 1.9,
    "Other renewables": 12.8,
    "primaryFossil": 85.3,
    "powerFossil": 64.9,
    "powerNuclear": 0.0,
    "importDependence": -211.2
  },
  {
    "name": "Germany",
    "primaryEj": 11.5,
    "Oil": 37.3,
    "Gas": 24.9,
    "Coal": 13.9,
    "Nuclear": 0.0,
    "Hydro": 1.7,
    "Other renewables": 22.3,
    "primaryFossil": 76.0,
    "powerFossil": 41.4,
    "powerNuclear": 0.0,
    "importDependence": 66.8
  },
  {
    "name": "France",
    "primaryEj": 9.1,
    "Oil": 31.3,
    "Gas": 12.9,
    "Coal": 2.0,
    "Nuclear": 37.4,
    "Hydro": 7.0,
    "Other renewables": 9.5,
    "primaryFossil": 46.1,
    "powerFossil": 5.1,
    "powerNuclear": 67.7,
    "importDependence": 39.7
  },
  {
    "name": "United Kingdom",
    "primaryEj": 7.0,
    "Oil": 38.8,
    "Gas": 32.3,
    "Coal": 2.5,
    "Nuclear": 5.2,
    "Hydro": 0.7,
    "Other renewables": 20.6,
    "primaryFossil": 73.5,
    "powerFossil": 35.1,
    "powerNuclear": 14.3,
    "importDependence": 47.6
  },
  {
    "name": "Indonesia",
    "primaryEj": 10.7,
    "Oil": 29.4,
    "Gas": 15.8,
    "Coal": 43.8,
    "Nuclear": 0.0,
    "Hydro": 2.2,
    "Other renewables": 8.8,
    "primaryFossil": 89.0,
    "powerFossil": 81.9,
    "powerNuclear": 0.0,
    "importDependence": -92.8
  }
];

export const SOURCE_NOTE =
  "2024 data. Mix: Our World in Data (Energy Institute, Ember). Import dependence: Eurostat (EU, Germany, France) and World Bank (others); the two define it slightly differently.";
