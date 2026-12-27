import { initializeBaseUnitDropdowns } from "./ts/dropdown_menu_logic";
import { updateMeasurements, updateFormula } from "./ts/input-logic";


function main(): void {
    initializeBaseUnitDropdowns();
    
    // Testing
    const input1 = document.getElementById("input1") as HTMLInputElement | undefined;
    const input2 = document.getElementById("input2") as HTMLInputElement | undefined;

    if (!input1 || !input2) {
        console.error("One or more inputs are undefined!");
        return;
    }

    input1.addEventListener("input", () => {
        const measurement1Value = (document.getElementById("measurement-1") as HTMLElement)?.innerText ?? '';
        const measurement2Value = (document.getElementById("measurement-2") as HTMLElement)?.innerText ?? '';
        updateMeasurements(true, "input2");
        updateFormula(true, measurement1Value, measurement2Value);
    });
    input2.addEventListener("input", () => {
        const measurement1Value = (document.getElementById("measurement-1") as HTMLElement)?.innerText ?? '';
        const measurement2Value = (document.getElementById("measurement-2") as HTMLElement)?.innerText ?? '';
        updateMeasurements(true, "input1");
        updateFormula(true, measurement1Value, measurement2Value);
    });
}

main();