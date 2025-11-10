import { Module } from '@nestjs/common';
import { AdmissionEnquiryModule } from './admission-enquiry/admission-enquiry.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSourceOptions } from '../DataBase/data-source';

@Module({
  imports: [TypeOrmModule.forRoot(dataSourceOptions),AdmissionEnquiryModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
