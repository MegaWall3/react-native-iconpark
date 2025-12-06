/**
 * 生成所有 IconPark 图标的 React Native 组件
 * 
 * 这个脚本会：
 * 1. 从 @icon-park/svg 获取所有图标
 * 2. 为每个图标生成一个 React Native 组件
 * 3. 生成统一的导出文件
 */

const fs = require('fs');
const path = require('path');

// 获取 @icon-park/svg 的所有图标
const iconParkSvg = require('@icon-park/svg');

// 需要排除的非图标函数
const excludedNames = [
  'DEFAULT_ICON_CONFIGS',
  'setConfig',
  'Theme',
];

// 获取所有图标名称
const iconNames = Object.keys(iconParkSvg).filter(
  (name) => typeof iconParkSvg[name] === 'function' && !excludedNames.includes(name)
);

console.log(`找到 ${iconNames.length} 个图标`);

// 创建 src/icons 目录
const iconsDir = path.join(__dirname, '../src/icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// 为每个图标生成组件文件
iconNames.forEach((iconName) => {
  const componentContent = `import { createIcon } from '../IconWrapper';
import { ${iconName} } from '@icon-park/svg';

/**
 * ${iconName} 图标组件
 */
export default createIcon(${iconName});
`;

  const filePath = path.join(iconsDir, `${iconName}.tsx`);
  fs.writeFileSync(filePath, componentContent, 'utf-8');
});

console.log(`已生成 ${iconNames.length} 个图标组件文件`);

// 生成 index.ts 导出文件
const indexContent = `/**
 * React Native IconPark
 * 
 * IconPark 图标库的 React Native 版本
 * 基于 @icon-park/svg 和 react-native-svg
 */

export { createIcon } from './IconWrapper';
export type { IconProps, Theme, StrokeLinecap, StrokeLinejoin, IIconConfig } from './types';

// 导出所有图标组件
${iconNames
  .map((iconName) => `export { default as ${iconName} } from './icons/${iconName}';`)
  .join('\n')}
`;

const indexPath = path.join(__dirname, '../src/index.ts');
fs.writeFileSync(indexPath, indexContent, 'utf-8');

console.log('已生成 index.ts 导出文件');

// 生成图标列表文件（用于文档）
const iconListContent = `/**
 * 所有可用的图标列表
 */
export const ALL_ICONS = [
${iconNames.map((name) => `  '${name}',`).join('\n')}
] as const;

export type IconName = typeof ALL_ICONS[number];
`;

const iconListPath = path.join(__dirname, '../src/iconList.ts');
fs.writeFileSync(iconListPath, iconListContent, 'utf-8');

console.log('已生成 iconList.ts 文件');
console.log('✅ 所有文件生成完成！');

