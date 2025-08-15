// Here we need to map the Http endpoint to gRPC
import { Controller, Get, Inject } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

interface UserService {
    getUsers(data:{}):Observable<{users:Array<{id:number;name:string;email:string}>}>;
}

@Controller('users')
export class UsersController {
    private userService:UserService;

    // Inject the client
    constructor(@Inject('USER_SERVICE') private client: ClientGrpc){}

    onModuleInit(){
        this.userService = this.client.getService<UserService>('UserService');
    }

    // Mapping the get http endpoint to getUsers gRPC Method
    @Get()
    getUsers() {
        return this.userService.getUsers({});
    }
}
