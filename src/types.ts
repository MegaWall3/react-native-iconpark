/**
 * IconPark 主题类型
 * - outline: 线性
 * - filled: 填充
 * - two-tone: 双色
 * - multi-color: 多色
 */
export type Theme = 'outline' | 'filled' | 'two-tone' | 'multi-color';

/**
 * 线条端点类型
 * - butt: 平头
 * - round: 圆头
 * - square: 方头
 */
export type StrokeLinecap = 'butt' | 'round' | 'square';

/**
 * 线条拐点类型
 * - miter: 尖角
 * - round: 圆角
 * - bevel: 斜角
 */
export type StrokeLinejoin = 'miter' | 'round' | 'bevel';

/**
 * IconPark 图标配置接口（与 @icon-park/react 保持一致）
 */
export interface IIconConfig {
  /** 图标大小 */
  size?: number | string;
  /** 线条宽度 */
  strokeWidth?: number;
  /** 线条端点类型 */
  strokeLinecap?: StrokeLinecap;
  /** 线条拐点类型 */
  strokeLinejoin?: StrokeLinejoin;
  /** 主题 */
  theme?: Theme;
  /** 
   * 图标颜色
   * - outline/filled: 传字符串，如 '#333'
   * - two-tone: 传数组，如 ['#333', '#2F88FF']
   * - multi-color: 传数组，如 ['#333', '#2F88FF', '#FFF', '#43CCF8']
   */
  fill?: string | string[];
}

/**
 * React Native 图标组件 Props
 */
export interface IconProps extends IIconConfig {
  /** 样式 */
  style?: any;
}

/**
 * IconPark SVG 配置（传给 @icon-park/svg 的参数）
 */
export interface ISvgIconConfig {
  size?: number | string;
  strokeWidth?: number;
  strokeLinecap?: StrokeLinecap;
  strokeLinejoin?: StrokeLinejoin;
  theme?: Theme;
  fill?: string | string[];
}

