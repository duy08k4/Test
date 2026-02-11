import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as dotenv from 'dotenv';
import 'reflect-metadata';

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });
  app.enableCors({
    origin: (origin, callback) => {
      // Mobile app (Capacitor / Cordova) → không có origin
      if (!origin) return callback(null, true);

      const allowList = [
        'http://localhost:5173', // React web
        'http://localhost:8100', // Ionic serve
        'http://127.0.0.1:5173',
        'http://127.0.0.1:8100',
        'http://localhost:1420',
        'http://localhost:3000',
        'https://ocean-admin.vercel.app',
      ];

      // Cho phép IP LAN (mobile truy cập)
      if (
        origin.startsWith('http://192.168.') ||
        origin.startsWith('http://10.') ||
        origin.startsWith('https://ocean-vn-app')
      ) {
        return callback(null, true);
      }

      if (allowList.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Not allowed by CORS'));
    },
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Accept, Authorization, X-Requested-With',
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // loại bỏ các field không có trong DTO
      forbidNonWhitelisted: true, // nếu có field thừa → ném lỗi 400
      transform: true, // tự convert type (string -> number, boolean ...)
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('OceanVN API')
    .setDescription('The OceanVN API description')
    .setVersion('1.0')
    .addTag('oceanvn')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port, '0.0.0.0');
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
