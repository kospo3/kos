class Calculator {
    calculateEmissions(data: { distance: number; fuelType: string; }): number {
        const emissionsFactor = this.getEmissionsFactor(data.fuelType);
        return data.distance * emissionsFactor;
    }

    private getEmissionsFactor(fuelType: string): number {
        const factors: { [key: string]: number } = {
            petrol: 2.31, // kg CO2 per liter
            diesel: 2.68, // kg CO2 per liter
            electric: 0.0, // kg CO2 per kWh
        };
        return factors[fuelType] || 0;
    }
}

export default Calculator;