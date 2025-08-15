// Here setup gRPC Client for User Microservice

import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';


@Module({
  imports:[
    ClientsModule.register([
      {
        name:'USER_SERVICE',
        transport:Transport.GRPC,
        options:{
          package:'user',
          protoPath:join(process.cwd(),'../proto/user.proto'),
          url:'localhost:5002' // User Microservice address
        }
      }
    ])
  ],
  controllers: [UsersController]
})
export class UsersModule {}
