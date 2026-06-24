import argon2 from "argon2-browser/dist/argon2-bundled.min.js";

const ARGON2_OPTIONS = {
  time: 2,
  mem: 19456,
  hashLen: 32,
  parallelism: 1,
  type: argon2.ArgonType.Argon2id,
};

const randomSalt = () => {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  return salt;
};

export const hashPassword = async (password) => {
  const result = await argon2.hash({
    pass: String(password),
    salt: randomSalt(),
    ...ARGON2_OPTIONS,
  });
  return result.encoded;
};

export const verifyPassword = async (password, passwordHash) => {
  if (!passwordHash?.startsWith("$argon2id$")) return false;
  try {
    await argon2.verify({
      pass: String(password),
      encoded: passwordHash,
      type: argon2.ArgonType.Argon2id,
    });
    return true;
  } catch {
    return false;
  }
};
