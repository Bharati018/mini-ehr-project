
import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  ParseIntPipe,
  Query,
} from '@nestjs/common';

import { ProvidersService } from './providers.service.js';
import { CreateProviderDto } from './dto/create-provider.dto.js';

@Controller('providers')
export class ProvidersController {
  constructor(
    private readonly providersService: ProvidersService,
  ) {}

  // Get all providers
  @Get()
  getAllProviders() {
    return this.providersService.getAllProviders();
  }

  // Create provider
  @Post()
  createProvider(@Body() data: CreateProviderDto) {
    return this.providersService.createProvider(data);
  }
  @Get('search')
searchProviders(@Query('name') name: string) {
  return this.providersService.searchProviders(name);
}
@Get('specialization')
getProvidersBySpecialization(
  @Query('specialization') specialization: string,
) {
  return this.providersService.getProvidersBySpecialization(specialization);
}
@Get('department')
getProvidersByDepartment(@Query('departmentId') departmentId: string) {
  return this.providersService.getProvidersByDepartment(
    Number(departmentId),
  );
}

  // Get provider by ID
  @Get(':id')
  getProviderById(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.providersService.getProviderById(id);
  }

}
