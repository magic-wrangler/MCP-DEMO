import fs from 'fs';

export default {
  // 加法
  sum({ a, b }) {
    return a + b;
  },

  // 创建文件
  createFile({ filename, content }) {
    try {
      console.log(filename, content);
      fs.writeFileSync(filename, content);
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  },
};
