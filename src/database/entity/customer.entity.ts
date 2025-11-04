/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */

import { ApiProperty } from '@nestjs/swagger';
import { EnumGender } from 'src/types/enums';
import {
  BaseEntity,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';

@Entity({ name: 'customer', orderBy: { id: 'ASC' } })
export class Customer extends BaseEntity {
  @ApiProperty({ description: 'ID', example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: '회원 이메일', example: 'example@ludin.com' })
  @Column({
    type: 'varchar',
    unique: true,
    nullable: true,
    default: null,
    comment: '회원 이메일',
  })
  email: string;

  @ApiProperty({ description: '회원 이름', example: '홍길동' })
  @Column({ type: 'varchar', comment: '회원 이름' })
  name: string;

  @ApiProperty({ description: '회원 연락처', example: '01011112222' })
  @Column({
    type: 'varchar',
    nullable: true,
    default: null,
    comment: '회원 연락처',
  })
  phone: string;

  @ApiProperty({ description: '회원 주소', example: null })
  @Column({
    type: 'varchar',
    nullable: true,
    default: null,
    comment: '회원 주소',
  })
  address: string;

  @ApiProperty({
    enum: EnumGender,
    description: '회원 성별',
    example: EnumGender.MALE,
  })
  @Column({
    type: 'enum',
    enum: EnumGender,
    nullable: true,
    default: null,
    comment: '회원 성별',
  })
  gender: EnumGender;

  @ApiProperty({ description: '회원 인증 ID', example: 'ludin' })
  @Column({ type: 'uuid', comment: '회원 인증 ID' })
  authId: string;

  @ApiProperty({ description: '생성일', example: new Date() })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: '수정일', example: new Date() })
  @UpdateDateColumn()
  updatedAt: Date;

  @ApiProperty({ description: '삭제일', example: null })
  @DeleteDateColumn()
  deletedAt: Date;
}
