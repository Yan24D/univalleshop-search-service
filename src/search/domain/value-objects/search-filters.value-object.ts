export class SearchFilters {
  private readonly name?: string;
  private readonly category?: string;
  private readonly minPrice?: number;
  private readonly maxPrice?: number;

  constructor(name?: string, category?: string, minPrice?: number, maxPrice?: number) {
    this.validate(minPrice, maxPrice);
    this.name = name;
    this.category = category;
    this.minPrice = minPrice;
    this.maxPrice = maxPrice;
  }

  private validate(minPrice?: number, maxPrice?: number): void {
    if (minPrice !== undefined && minPrice < 0) {
      throw new Error('Minimum price cannot be negative');
    }
    if (maxPrice !== undefined && maxPrice < 0) {
      throw new Error('Maximum price cannot be negative');
    }
    if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
      throw new Error('Minimum price cannot be greater than maximum price');
    }
  }

  getName(): string | undefined { return this.name; }
  getCategory(): string | undefined { return this.category; }
  getMinPrice(): number | undefined { return this.minPrice; }
  getMaxPrice(): number | undefined { return this.maxPrice; }

  hasFilters(): boolean {
    return !!(this.name || this.category || this.minPrice !== undefined || this.maxPrice !== undefined);
  }
}