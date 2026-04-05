import {
  Controller,
  Post,
  Body,
  Patch,
  Get,
  Request,
  UseGuards,
  HttpCode,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { LoginAdminDto } from './dto/login-admin.dto';
import { UpdateCredentialsDto } from './dto/update-credentials.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('admin')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @ApiOperation({ summary: 'Admin login' })
  @HttpCode(200)
  @Post('login')
  login(@Body() dto: LoginAdminDto) {
    return this.adminService.login(dto);
  }

  @ApiOperation({ summary: 'Update admin credentials (triggers email)' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Patch('credentials')
  updateCredentials(@Request() req, @Body() dto: UpdateCredentialsDto) {
    return this.adminService.updateCredentials(req.user.id, dto);
  }

  @ApiOperation({ summary: 'Get admin profile' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return this.adminService.getProfile(req.user.id);
  }
}
