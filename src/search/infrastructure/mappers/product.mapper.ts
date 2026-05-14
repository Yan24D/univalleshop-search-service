import { Product } from '../../domain/entities/product.entity';

export class ProductMapper {
  static toResponse(product: Product) {
    return {
      id: product.getId(),
      name: product.getName(),
      description: product.getDescription(),
      price: product.getPrice(),
      category: product.getCategory(),
      imageUrl: product.getImageUrl(),
      stock: product.getStock(),
      available: product.isAvailable(),
    };
  }
}