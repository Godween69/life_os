import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserEntity } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
  ) {}

  // =========================
  // FIND BY ID
  // =========================
  async findById(id: string): Promise<UserEntity | null> {
    return this.usersRepository.findOne({
      where: { id },
    });
  }

  // =========================
  // FIND BY EMAIL
  // =========================
  async findByEmail(email: string): Promise<UserEntity | null> {
    return this.usersRepository.findOne({
      where: { email },
    });
  }

  // =========================
  // FIND BY VERIFICATION TOKEN
  // =========================
  async findByVerificationToken(token: string): Promise<UserEntity | null> {
    return this.usersRepository.findOne({
      where: { verificationToken: token },
    });
  }

  // =========================
  // FIND BY RESET TOKEN
  // =========================
  async findByResetToken(token: string): Promise<UserEntity | null> {
    return this.usersRepository.findOne({
      where: { resetToken: token },
    });
  }

  // =========================
  // CREATE USER
  // =========================
  async createUser(
    email: string,
    passwordHash: string,
    verificationToken: string,
  ): Promise<UserEntity> {
    const user = this.usersRepository.create({
      email,
      passwordHash,
      verificationToken,
      isVerified: false,
    });

    return this.usersRepository.save(user);
  }

  // =========================
  // MARK AS VERIFIED
  // =========================
  async markAsVerified(userId: string): Promise<void> {
    await this.usersRepository.update(userId, {
      isVerified: true,
      verificationToken: null,
    });
  }

  // =========================
  // SET RESET TOKEN
  // =========================
  async setResetToken(
    userId: string,
    resetToken: string,
    expires: Date,
  ): Promise<void> {
    await this.usersRepository.update(userId, {
      resetToken,
      resetTokenExpires: expires,
    });
  }

  // =========================
  // UPDATE PASSWORD
  // =========================
  async updatePassword(userId: string, passwordHash: string): Promise<void> {
    await this.usersRepository.update(userId, {
      passwordHash,
    });
  }

  // =========================
  // CLEAR RESET TOKEN
  // =========================
  async clearResetToken(userId: string): Promise<void> {
    await this.usersRepository.update(userId, {
      resetToken: null,
      resetTokenExpires: null,
    });
  }
}
