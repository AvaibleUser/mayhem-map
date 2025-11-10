import { encode, jwtConfig, verify } from "@/config/auth.config";
import { userRepo } from "@/schemas/user.repo";
import { ConflictException, NotFoundException } from "@/types/exception.model";
import { AddUser, Login, PublicUser, Role, Token } from "@/types/user.model";
import { Jwt } from "@/types/util.model";
import { sign } from "hono/jwt";
import { ObjectId } from "mongoose";

async function generateToken(userId: string, role: Role): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iss: "self",
    sub: userId,
    iat: now,
    exp: now + 60 * 60 * 24,
    role: role,
  } satisfies Jwt;
  return await sign(payload, jwtConfig.privateKey, jwtConfig.alg);
}

async function find(id: ObjectId): Promise<PublicUser> {
  const user = await userRepo.findById(id, { password: 0 });
  if (!user) {
    throw new NotFoundException("El usuario no se ha encontrado");
  }
  return user.toObject();
}

async function login(login: Login): Promise<Token> {
  const user = await userRepo.findOne({ email: login.email });
  if (!user) {
    throw new NotFoundException("El usuario no se ha encontrado");
  }
  const isValid = await verify(login.password, user.password);
  if (!isValid) {
    throw new NotFoundException("El usuario no se ha encontrado");
  }
  const token = await generateToken(user._id.toString(), user.role);
  return { ...{ ...user.toObject(), password: undefined }, token };
}

async function add(user: AddUser): Promise<Token> {
  if (await userRepo.exists({ email: user.email })) {
    throw new ConflictException("El email ya está en uso");
  }
  const password = await encode(user.password);
  const newUser = await userRepo.create({ ...user, password });
  const token = await generateToken(newUser._id.toString(), newUser.role);
  return { ...{ ...newUser.toObject(), password: undefined }, token };
}

async function update(id: string, user: AddUser): Promise<PublicUser> {
  const updatedUser = await userRepo.findOneAndUpdate({ _id: id }, user, {
    new: true,
    projection: { password: 0 },
  });
  if (!updatedUser) {
    throw new NotFoundException("El usuario no se ha encontrado");
  }
  return updatedUser.toObject();
}

async function remove(id: string): Promise<void> {
  const user = await userRepo.findByIdAndUpdate(
    { _id: id },
    { deleted: true },
    { new: true, projection: { password: 0 } }
  );
  if (!user) {
    throw new NotFoundException("El usuario no se ha encontrado");
  }
}

export const userController = { find, login, add, update, remove };
