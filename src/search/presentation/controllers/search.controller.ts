import { Controller, Get, Query } from '@nestjs/common';
import { SearchProductsUseCase } from '../../application/use-cases/search-products.use-case';
import { SearchRequestDto } from '../dto/search-request.dto';
import { ProductMapper } from '../../infrastructure/mappers/product.mapper';

@Controller('search')
export class SearchController {
  constructor(
    private readonly searchProductsUseCase: SearchProductsUseCase,
  ) {}

  @Get()
  async search(@Query() dto: SearchRequestDto) {
    const products = await this.searchProductsUseCase.execute({
      name: dto.name,
      category: dto.category,
      minPrice: dto.minPrice,
      maxPrice: dto.maxPrice,
    });

    return {
      total: products.length,
      results: products.map(p => ProductMapper.toResponse(p)),
    };
  }
}