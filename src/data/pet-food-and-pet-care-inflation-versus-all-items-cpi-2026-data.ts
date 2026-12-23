/**
 * Pet prices. Built December 23, 2026 from BLS data.
 */

export const ANNUAL = [
  {
    "year": "2019",
    "Pet food": 100.0,
    "Pet services, incl. vets": 100.0,
    "Vet services": 100.0,
    "All consumer prices": 100.0
  },
  {
    "year": "2020",
    "Pet food": 100.1,
    "Pet services, incl. vets": 103.4,
    "Vet services": 103.7,
    "All consumer prices": 101.2
  },
  {
    "year": "2021",
    "Pet food": 100.8,
    "Pet services, incl. vets": 108.1,
    "Vet services": 108.1,
    "All consumer prices": 106.0
  },
  {
    "year": "2022",
    "Pet food": 111.1,
    "Pet services, incl. vets": 117.5,
    "Vet services": 117.6,
    "All consumer prices": 114.5
  },
  {
    "year": "2023",
    "Pet food": 122.9,
    "Pet services, incl. vets": 127.9,
    "Vet services": 128.7,
    "All consumer prices": 119.2
  },
  {
    "year": "2024",
    "Pet food": 123.1,
    "Pet services, incl. vets": 135.5,
    "Vet services": 138.2,
    "All consumer prices": 122.7
  }
];

export const CHANGES = [
  {
    "item": "Pet food",
    "July 2025": 0.1,
    "July 2026": 1.3,
    "November 2026": 2.5
  },
  {
    "item": "Pet services, incl. vets",
    "July 2025": 5.6,
    "July 2026": 4.5,
    "November 2026": 3.9
  },
  {
    "item": "Vet services",
    "July 2025": 6.4,
    "July 2026": 4.7,
    "November 2026": 5.9
  },
  {
    "item": "All consumer prices",
    "July 2025": 2.7,
    "July 2026": 3.4,
    "November 2026": 3.7
  }
];

export const SOURCE_NOTE =
  "Source: BLS consumer price index.";
