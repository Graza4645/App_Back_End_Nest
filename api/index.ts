import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { ValidationPipe } from '@nestjs/common';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';

const server = express();

export default async (req: any, res: any) => {
  if (!server.locals.app) {
    const app = await NestFactory.create(AppModule, new ExpressAdapter(server));
    
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
    }));
    
    app.setGlobalPrefix('api/v1');
    app.enableCors();
    
    await app.init();
    server.locals.app = app;
  }
  
  return server(req, res);
};