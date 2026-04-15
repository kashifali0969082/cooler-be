import { User } from '../../entities/user.entity';
import { Repository } from 'typeorm';
import { AuthDto } from '../auth/dto/auth.dto';
export declare class UserService {
    private userRepo;
    constructor(userRepo: Repository<User>);
    register(body: AuthDto): Promise<User>;
    findAll(): Promise<unknown>;
    getByUserByEmail(email: string): Promise<User>;
    softDeleteUser(userId: string): Promise<void>;
}
