import * as React from 'react';
import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import type { IconProps, ISvgIconConfig } from './types';

/**
 * 创建图标包装器组件
 */
export function createIcon(
  iconFunction: (config: ISvgIconConfig) => string,
  defaultConfig?: ISvgIconConfig
) {
  const IconComponent = (props: IconProps) => {
    const {
      size = 24,
      fill,
      strokeWidth = 4,
      strokeLinecap = 'round',
      strokeLinejoin = 'round',
      theme = 'outline',
      style,
    } = props;

    // 计算最终尺寸
    const actualSize = typeof size === 'number' ? size : parseInt(String(size), 10) || 24;

    // 构建传给 @icon-park/svg 的配置
    const iconConfig: ISvgIconConfig = {
      size: actualSize,
      strokeWidth,
      strokeLinecap,
      strokeLinejoin,
      theme,
      ...defaultConfig,
    };

    // 处理颜色
    if (theme === 'two-tone') {
      // 双色主题：需要 2 个颜色
      if (fill && Array.isArray(fill) && fill.length >= 2) {
        iconConfig.fill = fill.slice(0, 2);
      } else {
        iconConfig.fill = fill || ['#333', '#2F88FF'];
      }
    } else if (theme === 'multi-color') {
      // 多色主题：需要 4 个颜色
      if (fill && Array.isArray(fill) && fill.length >= 4) {
        iconConfig.fill = fill.slice(0, 4);
      } else {
        iconConfig.fill = fill || ['#333', '#2F88FF', '#FFF', '#43CCF8'];
      }
    } else {
      // 单色主题（outline 或 filled）
      iconConfig.fill = fill || '#333';
    }

    // 生成 SVG 字符串
    const svgString = iconFunction(iconConfig);

    return (
      <View style={[{ width: actualSize, height: actualSize }, style]}>
        <SvgXml
          xml={svgString}
          width={actualSize}
          height={actualSize}
        />
      </View>
    );
  };

  IconComponent.displayName = `Icon(${iconFunction.name || 'Unknown'})`;
  
  return IconComponent;
}

export default createIcon;

