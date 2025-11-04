import { Injectable } from '@nestjs/common';
import { Customer } from 'src/database/entity/customer.entity';
import { DataSource } from 'typeorm';

@Injectable()
export class CustomerService {
  constructor(private readonly dataSource: DataSource) {}

  async findAllCustomer() {
    return this.dataSource.getRepository(Customer).find();
  }
}
