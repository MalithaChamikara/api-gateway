import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule); // This will listen http requests
  // // Enable Microservices
  // app.connectMicroservice({
  //   transport:Transport.GRPC
  // });
  // await app.startAllMicroservices(); // Start Microservice listeners
  await app.listen(3000)//Http port
}
bootstrap();
