import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { ValidationPipe } from '@nestjs/common';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';
import { VercelRequest, VercelResponse } from '@vercel/node';

const server = express();
let app: any;

export default async (req: VercelRequest, res: VercelResponse) => {
  try {
    if (!app) {
      app = await NestFactory.create(AppModule, new ExpressAdapter(server));
      
      app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: false,
        transform: true,
      }));
      
      app.setGlobalPrefix('api/v1');
      app.enableCors({
        origin: true,
        credentials: true,
      });
      
      await app.init();
    }
    
    server(req, res);
  } catch (error) {
    console.error('Serverless function error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};