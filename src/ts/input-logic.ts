



import { convertUnits } from './unit-conversions.js';

export function updateMeasurements(isEnabled: boolean, targetID: string): void {

    /**
     * @isEnabled debug argument to enable or disable this functions behavior
     * @targetID The specific input to be changed
     */
    if (!isEnabled) { return; }

    console.log("Attempting to update values...");

    // Get Inputs
    const input1EL = document.getElementById("input1") as HTMLInputElement | undefined;
    const input2EL = document.getElementById("input2") as HTMLInputElement | undefined;
    if (!input1EL || !input2EL) {
        console.error("updateMeasurements() >> Input1 or Input2 is undefined!");
        return;
    }

    let input1Value: number = parseFloat(input1EL.value);
    let input2Value: number = parseFloat(input2EL.value);

    // Get current measurements
    const measurment1EL = document.getElementById("measurement-1") as HTMLElement | undefined;
    const measurment2EL = document.getElementById("measurement-2") as HTMLElement | undefined;
    if (!measurment1EL || !measurment2EL) {
        console.error(`updateMeasurements() >> One or more measurements are undefined!`);
        return;
    }

    const measurement1Value = measurment1EL.innerText;
    const measurement2Value = measurment2EL.innerText;

    // Get the target input
    const targetEL = document.getElementById(targetID);
    if (!targetEL) {
        console.error(`updateMeasurements() >> could not find element with ID: '${targetEL}'`);
        return;
    }

    // Start Conversion
    if (targetID === "input1") { // Changing input1
        if (input2Value === undefined || isNaN(input2Value)) { input2Value = 0.0; }

        const convertedValue = convertUnits(measurement2Value, measurement1Value, input2Value);
        input1EL.value = convertedValue;
        console.log(`new input1 value: ${convertedValue}`);
    }

    if (targetID === "input2") { // Changing input2
        if (input1Value === undefined || isNaN(input1Value)) { input1Value = 0.0; }

        const convertedValue = convertUnits(measurement1Value, measurement2Value, input1Value);
        input2EL.value = convertedValue;
        console.log(`new input2 value: ${convertedValue}`);
    }
}

export function updateFormula(isEnabled: boolean, measurement1: string, measurement2: string): void {
    if (!isEnabled) { return; }

    const formulaDisplay = document.getElementById("formula-display");
    if (!formulaDisplay) {
        console.error("updateFormula() >> formula-display element not found!");
        return;
    }

    // Symbol map: full name → short symbol
    const symbols: Record<string, string> = {
        'Millimeter': 'mm', 'Centimeter': 'cm', 'Meter': 'm', 'Kilometer': 'km',
        'Inch': 'in', 'Foot': 'ft', 'Yard': 'yd', 'Mile': 'mi',
        'Ounce': 'oz', 'Pound': 'lb', 'Ton': 'tn', 'Stone': 'st',
        'Milligram': 'mg', 'Gram': 'g', 'Kilogram': 'kg', 'Metric Ton': 't',
        'Fluid Ounce': 'fl oz', 'Cup': 'cup', 'Pint': 'pt', 'Gallon': 'gal',
        'Milliliter': 'mL', 'Liter': 'L', 'Cubic Meter': 'm³',
        'Second': 's', 'Minute': 'min', 'Hour': 'h', 'Day': 'd',
        'Celsius': 'C', 'Fahrenheit': 'F', 'Kelvin': 'K'
    };

    const a = symbols[measurement1] ?? measurement1;
    const b = symbols[measurement2] ?? measurement2;

    // Temperature formulas (measurement1 = from, measurement2 = to)
    if (measurement1 === 'Celsius' && measurement2 === 'Fahrenheit') {
        formulaDisplay.innerText = `F = C × 9/5 + 32`;
        console.log(`Formula: F = C × 9/5 + 32`);
    } else if (measurement1 === 'Fahrenheit' && measurement2 === 'Celsius') {
        formulaDisplay.innerText = `C = (F - 32) × 5/9`;
        console.log(`Formula: C = (F - 32) × 5/9`);
    } else if (measurement1 === 'Celsius' && measurement2 === 'Kelvin') {
        formulaDisplay.innerText = `K = C + 273.15`;
        console.log(`Formula: K = C + 273.15`);
    } else if (measurement1 === 'Kelvin' && measurement2 === 'Celsius') {
        formulaDisplay.innerText = `C = K - 273.15`;
        console.log(`Formula: C = K - 273.15`);
    } else if (measurement1 === 'Fahrenheit' && measurement2 === 'Kelvin') {
        formulaDisplay.innerText = `K = (F - 32) × 5/9 + 273.15`;
        console.log(`Formula: K = (F - 32) × 5/9 + 273.15`);
    } else if (measurement1 === 'Kelvin' && measurement2 === 'Fahrenheit') {
        formulaDisplay.innerText = `F = (K - 273.15) × 9/5 + 32`;
        console.log(`Formula: F = (K - 273.15) × 9/5 + 32`);
    } else {
        // Linear conversions (length, mass, volume, time)
        const categories = [
            { name: 'Length', units: { 'Millimeter': 1, 'Centimeter': 10, 'Meter': 1000, 'Kilometer': 1000000, 'Inch': 25.4, 'Foot': 304.8, 'Yard': 914.4, 'Mile': 1609344 } },
            { name: 'Mass', units: { 'Ounce': 28349.5, 'Pound': 453592, 'Ton': 907185000, 'Stone': 6350290, 'Milligram': 1, 'Gram': 1000, 'Kilogram': 1000000, 'Metric Ton': 1000 } },
            { name: 'Volume', units: { 'Fluid Ounce': 29573.5, 'Cup': 236588, 'Pint': 473176, 'Gallon': 1892760, 'Milliliter': 1, 'Liter': 1000, 'Cubic Meter': 1000000 } },
            { name: 'Time', units: { 'Second': 1, 'Minute': 60, 'Hour': 3600, 'Day': 86400 } }
        ];

        let z: number | null = null;
        let catName = '';
        for (const category of categories) {
            const units = category.units as unknown as Record<string, number>;
            if (units[measurement1] !== undefined && units[measurement2] !== undefined) {
                z = units[measurement1] / units[measurement2];
                catName = category.name;
                break;
            }
        }

        if (z !== null) {
            formulaDisplay.innerText = `${b} = ${a} × ${z}`;
            console.log(`Formula: ${b} = ${a} × ${z} (${catName})`);
        } else {
            formulaDisplay.innerText = 'Formula Will Show Here...';
            console.log('Formula: no matching formula found');
        }
    }
}