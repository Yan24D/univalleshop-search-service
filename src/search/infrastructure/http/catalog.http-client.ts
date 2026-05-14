import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import type { SearchRepository } from '../../domain/repositories/search.repository';
import type { SearchFilters } from '../../domain/value-objects/search-filters.value-object';
import { Product } from '../../domain/entities/product.entity';

@Injectable()
export class CatalogHttpClient implements SearchRepository {
  private readonly logger = new Logger(CatalogHttpClient.name);
  private readonly catalogUrl = process.env.CATALOG_SERVICE_URL || 'http://localhost:3001';

  constructor(private readonly httpService: HttpService) {}

  async findProducts(filters: SearchFilters): Promise<Product[]> {
    try {
      const params: Record<string, string> = {};

      if (filters.getName()) params.name = filters.getName()!;
      if (filters.getCategory()) params.category = filters.getCategory()!;
      if (filters.getMinPrice() !== undefined) params.minPrice = String(filters.getMinPrice());
      if (filters.getMaxPrice() !== undefined) params.maxPrice = String(filters.getMaxPrice());

      const response = await firstValueFrom(
        this.httpService.get(`${this.catalogUrl}/products`, { params })
      );

      return response.data.map((item: any) => new Product(
        item.id,
        item.name,
        item.description,
        item.price,
        item.category,
        item.imageUrl,
        item.stock,
      ));
    } catch (error) {
      this.logger.error('Error connecting to Catalog Service', error);
      return [];
    }
  }
}