import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './student.entity';
import { Repository } from 'typeorm';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
  ) {}

  async saveStudent(dto: Student) {
    return this.studentRepository.save(dto);
  }

  async getAllStudents(): Promise<Student[]> {
    return this.studentRepository.find();
  }

  async getStudentById(id: number) {
    return this.studentRepository.findOne({ where: { id } });
  }

  async udateStudnet(id: number, dto: UpdateStudentDto) {
    const result = await this.studentRepository.update(id, dto);
    const affected = result.affected ?? 0;
    if (affected > 0) {
      const updated = await this.studentRepository.findOne({ where: { id } });
      return { success: true, affected, data: updated };
    }
    return { success: false, affected };
  }

  async deleteStudent(id: number) {
    const result = await this.studentRepository.delete(id);
    const affected = result.affected ?? 0;
    return { success: affected > 0, affected };
  }
}
