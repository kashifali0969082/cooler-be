import {
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './entities/admin.entity';
import { LoginAdminDto } from './dto/login-admin.dto';
import { UpdateCredentialsDto } from './dto/update-credentials.dto';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { MailService } from '../mail/mail.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminService implements OnModuleInit {
  private readonly logger = new Logger(AdminService.name);

  constructor(
    @InjectRepository(Admin) private adminRepository: Repository<Admin>,
    private jwtService: JwtService,
    private config: ConfigService,
    private mailService: MailService,
  ) {}

  async onModuleInit() {
    await this.seedDefaultAdmin();
  }

  private async seedDefaultAdmin() {
    const count = await this.adminRepository.count();
    if (count === 0) {
      const admin = this.adminRepository.create({
        email: 'admin@cooler.com',
        password: 'Admin@123',
        adminId: 'ADM-001',
        role: 'admin',
      });
      await this.adminRepository.save(admin);
      this.logger.log('Default admin seeded (TypeORM): admin@cooler.com / Admin@123');
    }
  }

  async login(dto: LoginAdminDto) {
    const admin = await this.adminRepository.findOne({ where: { email: dto.email } });
    if (!admin) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
    }
    const isMatch = await bcrypt.compare(dto.password, admin.password);
    if (!isMatch) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
    }

    const token = this.jwtService.sign(
      { id: admin.id, email: admin.email, adminId: admin.adminId },
      { secret: this.config.get<string>('JWT_SECRET'), expiresIn: '24h' },
    );

    return {
      access_token: token,
      admin: {
        id: admin.id,
        email: admin.email,
        adminId: admin.adminId,
        role: admin.role,
      },
    };
  }

  async updateCredentials(id: number, dto: UpdateCredentialsDto) {
    const admin = await this.adminRepository.findOne({ where: { id } });
    if (!admin) {
      throw new HttpException('Admin not found', HttpStatus.NOT_FOUND);
    }

    const changes: { field: string; newValue?: string }[] = [];

    if (dto.email && dto.email !== admin.email) {
      changes.push({ field: 'Email', newValue: dto.email });
      admin.email = dto.email;
    }
    if (dto.adminId && dto.adminId !== admin.adminId) {
      changes.push({ field: 'Admin ID', newValue: dto.adminId });
      admin.adminId = dto.adminId;
    }
    if (dto.password) {
      changes.push({ field: 'Password', newValue: undefined });
      admin.password = await bcrypt.hash(dto.password, 10);
    }

    if (changes.length === 0) {
      return { message: 'No changes detected' };
    }

    await this.adminRepository.save(admin);

    const emailTarget = dto.email || admin.email;
    this.mailService
      .sendCredentialUpdateEmail(emailTarget, changes)
      .catch((err) => this.logger.error('Email send error:', err));

    return { message: 'Credentials updated successfully (TypeORM). A notification email has been sent.' };
  }

  async getProfile(id: number) {
    const admin = await this.adminRepository.findOne({ where: { id } });
    if (!admin) throw new HttpException('Admin not found', HttpStatus.NOT_FOUND);
    delete admin.password;
    return admin;
  }
}
