export interface EmissionData {
    distance: number; // 移動距離（キロメートル）
    fuelType: string; // 燃料の種類（例：ガソリン、ディーゼル）
    fuelConsumption: number; // 燃料消費量（リットル/100km）
    passengers?: number; // 乗客数（オプション）
}