export class Product {
  constructor(
    private readonly id: string,
    private readonly name: string,
    private readonly description: string,
    private readonly price: number,
    private readonly category: string,
    private readonly imageUrl: string,
    private readonly stock: number,
  ) {}

  getId(): string { return this.id; }
  getName(): string { return this.name; }
  getDescription(): string { return this.description; }
  getPrice(): number { return this.price; }
  getCategory(): string { return this.category; }
  getImageUrl(): string { return this.imageUrl; }
  getStock(): number { return this.stock; }

  isAvailable(): boolean {
    return this.stock > 0;
  }

  matchesFilters(name?: string, category?: string, minPrice?: number, maxPrice?: number): boolean {
    if (name && !this.name.toLowerCase().includes(name.toLowerCase())) {
      return false;
    }
    if (category && this.category.toLowerCase() !== category.toLowerCase()) {
      return false;
    }
    if (minPrice !== undefined && this.price < minPrice) {
      return false;
    }
    if (maxPrice !== undefined && this.price > maxPrice) {
      return false;
    }
    return true;
  }
}