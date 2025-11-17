import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateStudentDto {
  @ApiPropertyOptional({ description: 'The name of the student' })
  name?: string;

  @ApiPropertyOptional({ description: 'The email of the student' })
  email?: string;

  @ApiPropertyOptional({ description: 'The password of the student' })
  password?: string;
}
