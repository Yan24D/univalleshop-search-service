import type { Product } from '../entities/product.entity';
import type { SearchFilters } from '../value-objects/search-filters.value-object';

export interface SearchRepository {
  findProducts(filters: SearchFilters): Promise<Product[]>;
}

export const SEARCH_REPOSITORY = 'SEARCH_REPOSITORY';