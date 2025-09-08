export function calculateCO2(distance: number, fuelEfficiency: number, fuelType: 'gasoline' | 'diesel'): number {
    const fuelEmissionFactors = {
        gasoline: 2.31, // kg CO2 per liter
        diesel: 2.68 // kg CO2 per liter
    };

    const litersUsed = distance / fuelEfficiency;
    const emissions = litersUsed * fuelEmissionFactors[fuelType];

    return emissions;
}