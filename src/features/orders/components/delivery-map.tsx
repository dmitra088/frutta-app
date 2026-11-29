import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import { colors, radii } from '@/theme';

type MapPoint = {
  x: number;
  y: number;
};

type MapArea = MapPoint & {
  width: number;
  height: number;
};

const MAP_WIDTH = 274;
const MAP_HEIGHT = 150;

const PIN_PATH = 'M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z';
const PIN_TIP: MapPoint = { x: 12, y: 22 };
const PIN_CENTER: MapPoint = { x: 12, y: 10 };
const PIN_SCALE = 1.25;

const AVENUES = 'M-8 40H282M-8 106H282';
const STREETS = 'M58 -8V158M148 -8V158M226 -8V158';
const LANES = 'M-8 73H58M148 73H226M186 -8V40M100 106V158';
const ROUTE = 'M36 40H140Q148 40 148 48V98Q148 106 156 106H218Q226 106 226 114V128';

const RESTAURANT: MapPoint = { x: 36, y: 40 };
const HOME: MapPoint = { x: 226, y: 128 };

const BLOCKS: readonly MapArea[] = [
  { x: 6, y: 6, width: 43, height: 24 },
  { x: 67, y: 6, width: 72, height: 24 },
  { x: 193, y: 6, width: 24, height: 24 },
  { x: 6, y: 80, width: 43, height: 16 },
  { x: 157, y: 50, width: 60, height: 16 },
  { x: 235, y: 50, width: 44, height: 46 },
  { x: 67, y: 116, width: 26, height: 40 },
  { x: 235, y: 116, width: 44, height: 40 },
];

const PARKS: readonly MapArea[] = [
  { x: 67, y: 50, width: 72, height: 46 },
  { x: 157, y: 116, width: 60, height: 40 },
];

const TREES: readonly MapPoint[] = [
  { x: 81, y: 63 },
  { x: 95, y: 83 },
  { x: 125, y: 69 },
  { x: 172, y: 131 },
  { x: 193, y: 139 },
];

type RoutePinProps = {
  point: MapPoint;
  filled?: boolean;
};

function RoutePin({ point, filled = false }: RoutePinProps) {
  const offsetX = point.x - PIN_TIP.x * PIN_SCALE;
  const offsetY = point.y - PIN_TIP.y * PIN_SCALE;

  return (
    <G>
      <Ellipse
        cx={point.x}
        cy={point.y}
        rx={6}
        ry={2.4}
        fill={colors.primaryInk}
        fillOpacity={0.18}
      />
      <G transform={`translate(${offsetX} ${offsetY}) scale(${PIN_SCALE})`}>
        <Path
          d={PIN_PATH}
          fill={filled ? colors.primary : colors.surface}
          stroke={colors.primary}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <Circle
          cx={PIN_CENTER.x}
          cy={PIN_CENTER.y}
          r={3}
          fill={colors.surface}
          stroke={filled ? colors.surface : colors.primary}
          strokeWidth={2}
        />
      </G>
    </G>
  );
}

type DeliveryMapProps = {
  style?: StyleProp<ViewStyle>;
};

export function DeliveryMap({ style }: DeliveryMapProps) {
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="Delivery route map"
      style={[styles.map, style]}
    >
      <Svg
        style={StyleSheet.absoluteFill}
        width="100%"
        height="100%"
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
      >
        {BLOCKS.map((block) => (
          <Rect key={`${block.x}-${block.y}`} {...block} rx={4} fill={colors.surfaceMuted} />
        ))}
        {PARKS.map((park) => (
          <Rect
            key={`${park.x}-${park.y}`}
            {...park}
            rx={8}
            fill={colors.primarySurface}
            stroke={colors.primaryBorder}
            strokeWidth={1}
          />
        ))}
        {TREES.map((tree) => (
          <Circle
            key={`${tree.x}-${tree.y}`}
            cx={tree.x}
            cy={tree.y}
            r={3.5}
            fill={colors.primaryBorder}
          />
        ))}
        <Path d={LANES} fill="none" stroke={colors.surface} strokeWidth={4} />
        <Path d={STREETS} fill="none" stroke={colors.surface} strokeWidth={7} />
        <Path d={AVENUES} fill="none" stroke={colors.surface} strokeWidth={10} />
        <Path
          d={ROUTE}
          fill="none"
          stroke={colors.primaryBorder}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d={ROUTE}
          fill="none"
          stroke={colors.primary}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={[4, 7]}
        />
        <RoutePin point={RESTAURANT} />
        <RoutePin point={HOME} filled />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    width: '100%',
    aspectRatio: MAP_WIDTH / MAP_HEIGHT,
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.mapBackground,
  },
});
