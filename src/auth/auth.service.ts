import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import { Register , } from './dto/register.dto'
import { Login } from './dto/login.dto';
import *as bcrypt from 'bcrypt'

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ){}

  async register( registerDto: Register){
const { email, password, role} = registerDto

    const existingUser= await this.userService.findByEmail(email);
    if(existingUser){
        throw new ConflictException('User Already exists');
    }

    const hashedpassword=  await bcrypt.hash(password,10);
    const createUser= await this.userService.createUser({
      email,
      password: hashedpassword,
      role,
      isActive: true
    })

    const token= this.generateToken(createUser);

    return {
      Message: 'User registered successfully',
      accessToken: token,
      User: {
        id: createUser.id,
        email: createUser.email,
        role: createUser.role,
      }
    }
  }
  
  async login( loginDto: Login){
    const {email, password} = loginDto;

    const user = await this.userService.findByEmail(email);
    if(!user){
      throw new  UnauthorizedException('Invalid User Username or Login');
    }

    const isPassword= await bcrypt.compare(password, user.password);
    if(!isPassword){
      throw new UnauthorizedException('Invalid Username or password');
    }

    const token= this.generateToken(user);
    return{
      Message: 'Login successful',
      access: token,
      user:{
        id: user.id,
        email: user.email,
        role: user.role
      }
    }
  }

  private generateToken(user: any){
    const payload= {sub: user.id, email: user.email, role: user.role};
    return this.jwtService.sign(payload);
  }

  async validateToken(payload: any) {
        return this.userService.findById(payload.sub);
    }
}
