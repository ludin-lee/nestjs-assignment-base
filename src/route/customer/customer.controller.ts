import { Request } from 'express';
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CustomerService } from './customer.service';

@Controller({ path: 'customer', version: '1' })
export class CustomerController {
  constructor(private readonly service: CustomerService) {}

  @ApiTags('회원 전체 조회')
  @ApiOperation({
    summary: '회원 전체 리스트',
    description: '회원 전체리스트를 호출합니다.',
  })
  // @ApiBearerAuth('AccessToken')
  // @UseGuards()
  @Get('all')
  findAllCustomer() {
    return this.service.findAllCustomer();
  }
}
