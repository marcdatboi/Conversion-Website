



// Conversion factors to base unit for each unit
const lengthToBase: Record<string, number> = { // ex. 1cm == 10mm
  'Millimeter': 1, // base unit
  'Centimeter': 10, // Metric
  'Meter': 1000,// Metric
  'Kilometer': 1000000, // Metric
  'Inch': 25.4, // U.S.
  'Foot': 304.8, // U.S.
  'Yard': 914.4, // U.S.
  'Mile': 1609344 // U.S.
};

const massToBase: Record<string, number> = {
  'Ounce': 28349.5, // U.S.
  'Pound': 453592, // U.S.
  'Ton': 907185000, // U.S.
  'Stone': 6350290, // U.S.
  'Milligram': 1, // base unit
  'Gram': 1000, // Metric
  'Kilogram': 1000000, // Metric
  'Metric Ton': 1000 // Metric
};

const volumeToBase: Record<string, number> = {
  'Fluid Ounce': 29573.5, // U.S.
  'Cup': 236588, // U.S.
  'Pint': 473176, // U.S.
  'Gallon': 1892760, // U.S.
  'Milliliter': 1, // base unit
  'Liter': 1000, // Metric
  'Cubic Meter': 1000000 // Metric
};

const timeToBase: Record<string, number> = {
  'Second': 1, // base unit
  'Minute': 60, // Metric
  'Hour': 3600, // Metric
  'Day': 86400 // Metric
};

export function convertUnits(fromUnit: string, toUnit: string, value: number): string {
  const categories = [
    { name: 'Length', units: lengthToBase },
    { name: 'Mass', units: massToBase },
    { name: 'Volume', units: volumeToBase },
    { name: 'Time', units: timeToBase }
  ];

  // Find matching category
  for (const category of categories) {
    if (category.units[fromUnit] !== undefined && category.units[toUnit] !== undefined) {
      // Convert: fromUnit → base unit → toUnit
      const baseValue = value * category.units[fromUnit];
      const result = baseValue / category.units[toUnit];
      return String(Math.round(result * 100) / 100);
    }
  }

  // Temperature conversions (special handling)
  if (fromUnit === toUnit) return String(Math.round(value * 100) / 100);
  if (fromUnit === 'Celsius' && toUnit === 'Fahrenheit') return String(Math.round(((value * 9 / 5) + 32) * 100) / 100);
  if (fromUnit === 'Fahrenheit' && toUnit === 'Celsius') return String(Math.round(((value - 32) * 5 / 9) * 100) / 100);
  if (fromUnit === 'Celsius' && toUnit === 'Kelvin') return String(Math.round((value + 273.15) * 100) / 100);
  if (fromUnit === 'Kelvin' && toUnit === 'Celsius') return String(Math.round((value - 273.15) * 100) / 100);
  if (fromUnit === 'Fahrenheit' && toUnit === 'Kelvin') return String(Math.round(((value - 32) * 5 / 9 + 273.15) * 100) / 100);
  if (fromUnit === 'Kelvin' && toUnit === 'Fahrenheit') return String(Math.round(((value - 273.15) * 9 / 5 + 32) * 100) / 100);

  return '0';
}