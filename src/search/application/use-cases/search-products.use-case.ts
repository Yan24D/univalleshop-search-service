import { Inject, Injectable } from '@nestjs/common';
import type { SearchRepository } from '../../domain/repositories/search.repository';
import { SEARCH_REPOSITORY } from '../../domain/repositories/search.repository';
import { SearchFilters } from '../../domain/value-objects/search-filters.value-object';
import { Product } from '../../domain/entities/product.entity';
import type { SearchProductsDto } from '../dto/search-products.dto';

@Injectable()
export class SearchProductsUseCase {
  constructor(
    @Inject(SEARCH_REPOSITORY)
    private readonly searchRepository: SearchRepository,
  ) {}

  async execute(dto: SearchProductsDto): Promise<Product[]> {
    const filters = new SearchFilters(
      dto.name,
      dto.category,
      dto.minPrice,
      dto.maxPrice,
    );
    // "crea el Value Object — si los filtros son inválidos explota aquí"

    const products = await this.searchRepository.findProducts(filters);
    // "llama al repositorio que internamente consulta el Catalog Service"

    return products.filter(product =>
      product.matchesFilters(
        filters.getName(),
        filters.getCategory(),
        filters.getMinPrice(),
        filters.getMaxPrice(),
      )
    );
    // "aplica el filtrado usando el método de la entidad del dominio"
  }
}