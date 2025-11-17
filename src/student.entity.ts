import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ name: 'name', description: 'The name of the student' })
  @Column({ nullable: true })
  name: string;

  @ApiProperty({
    name: 'email',
    description: 'The email of the student',
  })
  @Column({ nullable: true })
  email: string;

  @ApiProperty({
    name: 'password',
    description: 'The password of the student',
  })
  @Column({ nullable: true })
  password: string;
}
