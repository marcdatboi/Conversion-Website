


// Causes the left side dropdowns to open and show only when
// a corresponding dropdown on the right side opens.
function syncBaseUnitDropdowns(triggeredDropdown: HTMLDetailsElement): void {
    var leftDropdowns = document.querySelector<HTMLElement>("#left-unit-conversions-container");
    var rightDropdowns = document.querySelector<HTMLElement>("#right-unit-conversions-container");

    if (!rightDropdowns || !leftDropdowns) {
            console.warn("syncBaseUnitDropdowns() > couldnt find 'right-unit-conversions-container'");
            return;
    }
    
    if (leftDropdowns?.contains(triggeredDropdown)) {
        const clickedUnit = triggeredDropdown.querySelector<HTMLDetailsElement>("summary");
        for (const otherUnitCategory of Array.from(rightDropdowns?.children)) {
            if (!(otherUnitCategory instanceof HTMLDetailsElement)) {
                return;
            }

            if (
                otherUnitCategory.querySelector("summary")?.textContent === 
                clickedUnit?.textContent
            ) {
                otherUnitCategory.style.visibility = triggeredDropdown.open ? "visible" : "hidden";
                otherUnitCategory.open = triggeredDropdown.open;
            }
        }
    } else if (rightDropdowns?.contains(triggeredDropdown)) {
        const clickedUnit = triggeredDropdown.querySelector<HTMLDetailsElement>("summary");
        for (const otherUnitCategory of Array.from(leftDropdowns?.children)) {
            if (!(otherUnitCategory instanceof HTMLDetailsElement)) {
                return;
            }

            if (
                otherUnitCategory.querySelector("summary")?.textContent === 
                clickedUnit?.textContent
            ) {
                otherUnitCategory.open = triggeredDropdown.open;
            }
        }
    }
}


// Adds clicking logic to base unit dropdowns.
function initializeBaseUnits(): void {
    var allDropdowns = document.querySelectorAll<HTMLDetailsElement>(".unit-category");
    
    for (const dropdown of allDropdowns) {
        dropdown.addEventListener("toggle", () => {
            const dropdownSummary: Element | null = dropdown.querySelector("summary");
            syncBaseUnitDropdowns(dropdown);
            console.log("%s base unit clicked, open = %s", dropdownSummary?.textContent, dropdown?.open);
        });
    }
}


function initializeUnits(): void {
    
}


export function initializeDropdowns(): void {
    initializeBaseUnits();
}