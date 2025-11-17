import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { Student } from './student.entity';
import { ApiOperation } from '@nestjs/swagger';
import { UpdateStudentDto } from './dto/update-student.dto';

@Controller('student')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new student' })
  async createStudent(@Body() dto: Student) {
    return this.appService.saveStudent(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all students' })
  async getAllStudents(): Promise<Student[]> {
    return this.appService.getAllStudents();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a student by ID' })
  async getStudentById(@Param('id') id: number) {
    return this.appService.getStudentById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a student by ID' })
  async updateStudent(@Param('id') id: number, @Body() dto: UpdateStudentDto) {
    return this.appService.udateStudnet(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a student by ID' })
  async deleteStudent(@Param('id') id: number) {
    return this.appService.deleteStudent(id);
  }
}
