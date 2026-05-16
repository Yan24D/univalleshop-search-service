import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { CatalogHttpClient } from './infrastructure/http/catalog.http-client';
import { SEARCH_REPOSITORY } from './domain/repositories/search.repository';
import { SearchProductsUseCase } from './application/use-cases/search-products.use-case';
import { SearchController } from './presentation/controllers/search.controller';

@Module({
  imports: [
    HttpModule,
    // "registra el módulo HTTP de NestJS para poder hacer llamadas a otros servicios"
  ],
  controllers: [SearchController],
  providers: [
    {
      provide: SEARCH_REPOSITORY,
      useClass: CatalogHttpClient,
      // "cuando alguien pida SEARCH_REPOSITORY, inyecta el CatalogHttpClient"
    },
    SearchProductsUseCase,
  ],
})
export class SearchModule {}