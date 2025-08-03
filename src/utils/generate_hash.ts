import * as bcrypt from 'bcrypt';
export const generateHash = async (item: string) => {
  const saltRounds = 10;
  return await bcrypt.hash(item, saltRounds);
};
