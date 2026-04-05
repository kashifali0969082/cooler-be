import { Entity, Column, BeforeInsert } from 'typeorm';
import Model from '../../../entities/base.entity';
import * as bcrypt from 'bcrypt';

@Entity('admins')
export class Admin extends Model {
  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ unique: true })
  adminId: string;

  @Column({ default: 'admin' })
  role: string;

  @BeforeInsert()
  async hashPassword() {
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 10);
    }
  }
}
