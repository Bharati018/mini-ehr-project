import { Body, Controller, Post, Get ,Param,Patch,Delete,} from '@nestjs/common';
import { DepartmentsService } from './departments.service.js';
import { CreateDepartmentDto } from './dto/create-department.dto.js';
import { UpdateDepartmentDto } from './dto/update-department.dto.js';

@Controller('departments')
export class DepartmentsController {
  constructor(private departmentsService: DepartmentsService) {}

  @Post()
  createDepartment(@Body() createDepartmentDto: CreateDepartmentDto) {
    return this.departmentsService.createDepartment(createDepartmentDto);
  }
  @Get()
getAllDepartments() {
  return this.departmentsService.getAllDepartments();
}
@Get(':id/providers')
getDoctorsByDepartment(@Param('id') id: string) {
  return this.departmentsService.getDoctorsByDepartment(Number(id));
}
@Patch(':id')
updateDepartment(
  @Param('id') id: string,
  @Body() data: UpdateDepartmentDto,
) {
  return this.departmentsService.updateDepartment(Number(id), data);
}
@Get(':id')
getDepartmentById(@Param('id') id: string) {
  return this.departmentsService.getDepartmentById(Number(id));
}
@Delete(':id')
deleteDepartment(@Param('id') id: string) {
  return this.departmentsService.deleteDepartment(Number(id));
}

}