import fs from 'fs'
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export function writeString(path: string, content: string) {
    const pathArr = path.split('/').filter(i => i);
    const name = pathArr.pop();
    const dir = pathArr.join('/');
    fs.mkdirSync(`${__dirname}/${dir}`, { recursive: true });
    const wContent = `
        const data =
            ${content}
        ;
        export default data
    `;
    fs.writeFileSync(`${__dirname}/${dir}/${name}`, wContent);
}

export function readObject(name: string) {
    // 判断文件是否存在
    if (!fs.existsSync(`${__dirname}/${name}`)) return null;
    // 动态导入
    const data = require(`${__dirname}/${name}`).default;
    return data.sort((a: any, b: any) => a.date < b.date ? 1 : -1);
}