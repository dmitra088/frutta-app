import type { ColorValue } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { colors, type ColorName } from '@/theme';

import { icons, type IconElement, type IconName } from './icons';

export type IconColor = ColorName | ColorValue;

export type IconProps = {
  name: IconName;
  size?: number;
  color?: IconColor;
  strokeWidth?: number;
  filled?: boolean;
  accessibilityLabel?: string;
};

function isColorName(color: IconColor): color is ColorName {
  return typeof color === 'string' && color in colors;
}

function resolveColor(color: IconColor): ColorValue {
  return isColorName(color) ? colors[color] : color;
}

function renderElement(element: IconElement, index: number) {
  switch (element.type) {
    case 'path':
      return <Path key={index} d={element.d} />;
    case 'circle':
      return <Circle key={index} cx={element.cx} cy={element.cy} r={element.r} />;
    case 'rect':
      return (
        <Rect
          key={index}
          x={element.x}
          y={element.y}
          width={element.width}
          height={element.height}
          rx={element.rx}
        />
      );
  }
}

export function Icon({
  name,
  size = 24,
  color = 'text',
  strokeWidth = 2,
  filled = false,
  accessibilityLabel,
}: IconProps) {
  const definition: (typeof icons)[IconName] = icons[name];
  const tint = resolveColor(color);
  const linecap = 'linecap' in definition ? definition.linecap : undefined;
  const linejoin = 'linejoin' in definition ? definition.linejoin : undefined;

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? tint : 'none'}
      stroke={tint}
      strokeWidth={strokeWidth}
      strokeLinecap={linecap}
      strokeLinejoin={linejoin}
      accessible={Boolean(accessibilityLabel)}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={accessibilityLabel ? 'image' : undefined}
      pointerEvents="none"
    >
      {definition.elements.map(renderElement)}
    </Svg>
  );
}
