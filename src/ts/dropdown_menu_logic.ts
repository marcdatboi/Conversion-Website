



export function initializeBaseUnitDropdowns(): void {
    var dropdowns = document.querySelectorAll<HTMLDetailsElement>(".unit-category");

    for (const dropdown of dropdowns) {
        dropdown.addEventListener("click", () => {
            const dropdownSummary: Element | null = dropdown.querySelector("summary")
            // mak this print what dropdown was clicked and if it was open or not
            console.log("%s base unit clicked, open = %s", dropdownSummary?.textContent, dropdown?.open)
        });
    }
}