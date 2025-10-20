import { Body, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/models/user.schema';

@Injectable()
export class AuthService {
    constructor(@InjectModel(User.name) private userModel : Model<User>){}
    async signup(@Body() body :any){
        
    }
}
