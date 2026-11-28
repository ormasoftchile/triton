import type {
  ResolvedTheme,
  LayoutResult,
  Scene,
  SceneElement,
  NodeAnchor,
  Point,
  Rect,
} from '../../../contracts/index.js';
import type {
  PlatformDocument,
  PlatformTier,
  PlatformBox,
  PlatformCard,
  PlatformBus,
} from './ir.js';
import { pen } from '../../../scene/build.js';
import { isDarkTheme } from '../../../theme/contrast.js';
import { defaultTheme } from '../../../theme/preset.js';

interface PlacedNode {
  readonly id: string;
  readonly bounds: Rect;
  readonly center: Point;
  readonly left: Point;
  readonly right: Point;
  readonly top: Point;
  readonly bottom: Point;
}

interface PlatformColors {
  readonly isDark: boolean;
  readonly isMono: boolean;
  readonly canvasBg: string;
  readonly dotColor: string;
  readonly dotOpacity: number;
  readonly figureText: string;
  readonly titleText: string;
  readonly descText: string;
  readonly tierTitle: string;
  readonly primaryText: string;
  readonly secondaryText: string;
  readonly habitatBg: string;
  readonly habitatBorder: string;
  readonly habitatTitle: string;
  readonly cdcBg: string;
  readonly cdcBorder: string;
  readonly cardBg: string;
  readonly cardBorder: string;
  readonly cardTitle: string;
  readonly cardSubtitle: string;
  readonly cardIcon: string;
  readonly gridCellBg: string;
  readonly gridCellBorder: string;
  readonly routingBg: string;
  readonly routingBorder: string;
  readonly routingTitle: string;
  readonly routingSubtitle: string;
  readonly busLine: string;
  readonly busLineWidth: number;
  readonly pauseBg: string;
  readonly pauseBorder: string;
  readonly pauseText: string;
}

function resolvePlatformColors(theme: ResolvedTheme): PlatformColors {
  const name = theme.name;
  const isDark = name === 'bw-dark' || name === 'dark' || name === 'midnight' || isDarkTheme(theme);
  const isMono = name === 'bw-light' || name === 'bw-dark' || name === 'bw' || name === 'minimal';
  const p = theme.palette;

  if (name === 'bw-dark') {
    return {
      isDark: true,
      isMono: true,
      canvasBg: '#171717',
      dotColor: '#3F3F3F',
      dotOpacity: 0.6,
      figureText: '#A3A3A3',
      titleText: '#FAFAFA',
      descText: '#D4D4D4',
      tierTitle: '#FAFAFA',
      primaryText: '#FAFAFA',
      secondaryText: '#A3A3A3',
      habitatBg: '#1E1E1E',
      habitatBorder: '#FAFAFA',
      habitatTitle: '#FAFAFA',
      cdcBg: '#262626',
      cdcBorder: '#FAFAFA',
      cardBg: '#262626',
      cardBorder: '#FAFAFA',
      cardTitle: '#FAFAFA',
      cardSubtitle: '#A3A3A3',
      cardIcon: '#FAFAFA',
      gridCellBg: '#2A2A2A',
      gridCellBorder: '#737373',
      routingBg: '#333333',
      routingBorder: '#FAFAFA',
      routingTitle: '#FAFAFA',
      routingSubtitle: '#D4D4D4',
      busLine: '#FAFAFA',
      busLineWidth: 1.8,
      pauseBg: '#262626',
      pauseBorder: '#FAFAFA',
      pauseText: '#FAFAFA',
    };
  }

  if (name === 'bw-light' || name === 'bw') {
    return {
      isDark: false,
      isMono: true,
      canvasBg: '#FFFFFF',
      dotColor: '#D4D4D4',
      dotOpacity: 0.7,
      figureText: '#737373',
      titleText: '#171717',
      descText: '#525252',
      tierTitle: '#171717',
      primaryText: '#171717',
      secondaryText: '#737373',
      habitatBg: '#FAFAFA',
      habitatBorder: '#171717',
      habitatTitle: '#171717',
      cdcBg: '#FFFFFF',
      cdcBorder: '#171717',
      cardBg: '#FFFFFF',
      cardBorder: '#171717',
      cardTitle: '#171717',
      cardSubtitle: '#525252',
      cardIcon: '#171717',
      gridCellBg: '#FFFFFF',
      gridCellBorder: '#525252',
      routingBg: '#171717',
      routingBorder: '#000000',
      routingTitle: '#FFFFFF',
      routingSubtitle: '#D4D4D4',
      busLine: '#171717',
      busLineWidth: 1.8,
      pauseBg: '#FFFFFF',
      pauseBorder: '#171717',
      pauseText: '#171717',
    };
  }

  if (isDark) {
    return {
      isDark: true,
      isMono: false,
      canvasBg: p.background || '#121212',
      dotColor: '#383838',
      dotOpacity: 0.5,
      figureText: p.textMuted || '#94A3B8',
      titleText: p.text || '#F8FAFC',
      descText: p.text || '#E2E8F0',
      tierTitle: p.text || '#F8FAFC',
      primaryText: p.text || '#F8FAFC',
      secondaryText: p.textMuted || '#94A3B8',
      habitatBg: p.surface || '#1E293B',
      habitatBorder: p.border || '#475569',
      habitatTitle: p.text || '#F8FAFC',
      cdcBg: p.surface || '#1E293B',
      cdcBorder: p.border || '#475569',
      cardBg: p.surface || '#1E293B',
      cardBorder: p.border || '#475569',
      cardTitle: p.text || '#F8FAFC',
      cardSubtitle: p.textMuted || '#94A3B8',
      cardIcon: p.text || '#F8FAFC',
      gridCellBg: '#0F172A',
      gridCellBorder: p.border || '#334155',
      routingBg: '#0F172A',
      routingBorder: p.border || '#475569',
      routingTitle: p.text || '#F8FAFC',
      routingSubtitle: p.textMuted || '#94A3B8',
      busLine: p.primary || '#94A3B8',
      busLineWidth: 1.6,
      pauseBg: p.surface || '#1E293B',
      pauseBorder: p.border || '#475569',
      pauseText: p.text || '#F8FAFC',
    };
  }

  return {
    isDark: false,
    isMono: false,
    canvasBg: p.background || '#FFFFFF',
    dotColor: '#CBD5E1',
    dotOpacity: 0.8,
    figureText: p.textMuted || '#64748B',
    titleText: p.text || '#0F172A',
    descText: p.textMuted || '#475569',
    tierTitle: p.text || '#0F172A',
    primaryText: p.text || '#0F172A',
    secondaryText: p.textMuted || '#64748B',
    habitatBg: '#FFFFFF',
    habitatBorder: p.border || '#0F172A',
    habitatTitle: p.text || '#0F172A',
    cdcBg: '#FFFFFF',
    cdcBorder: p.border || '#0F172A',
    cardBg: '#FFFFFF',
    cardBorder: p.border || '#0F172A',
    cardTitle: p.text || '#0F172A',
    cardSubtitle: p.textMuted || '#64748B',
    cardIcon: p.text || '#0F172A',
    gridCellBg: '#FFFFFF',
    gridCellBorder: '#334155',
    routingBg: '#FFFFFF',
    routingBorder: '#334155',
    routingTitle: p.text || '#0F172A',
    routingSubtitle: p.textMuted || '#64748B',
    busLine: '#334155',
    busLineWidth: 1.6,
    pauseBg: '#FFFFFF',
    pauseBorder: p.border || '#0F172A',
    pauseText: p.text || '#0F172A',
  };
}

export function layoutPlatform(
  doc: PlatformDocument,
  theme: ResolvedTheme = defaultTheme,
): LayoutResult {
  const p = pen(theme);
  const colors = resolvePlatformColors(theme);
  const elements: SceneElement[] = [];
  const defs: string[] = [];
  const anchors: Record<string, NodeAnchor> = {};

  // Add dot-matrix grid definition
  defs.push(
    `<pattern id="platform-dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="${colors.dotColor}" opacity="${colors.dotOpacity}"/></pattern>`,
  );

  const numTiers = doc.tiers.length;
  const tierWidths: number[] = doc.tiers.map((t) => {
    const boxes = t.items.filter(
      (it): it is PlatformBox => 'grid' in it || 'branch' in it || 'cards' in it,
    );
    const simpleCards = t.items.filter(
      (it): it is PlatformCard => !('grid' in it) && !('branch' in it) && !('cards' in it),
    );

    if (boxes.length === 0) {
      const hasSubtitle = simpleCards.some((c) => !!c.subtitle);
      return hasSubtitle ? 210 : 195;
    }
    let maxBoxW = 0;
    for (const b of boxes) {
      if (b.grid) {
        const cols = b.grid.columns || 3;
        const cellW = cols === 2 ? 200 : cols >= 3 ? 195 : 180;
        const bw = cols * cellW + (cols - 1) * 12 + 32;
        maxBoxW = Math.max(maxBoxW, bw >= 600 ? 660 : bw);
      }
      if (b.branch) {
        const bCards = b.branch.cards;
        const bW = 136;
        const bGap = 14;
        const totalBW = bCards.length * bW + (bCards.length - 1) * bGap + 32;
        maxBoxW = Math.max(maxBoxW, totalBW >= 600 ? 660 : totalBW);
      }
      if (!b.grid && !b.branch) {
        maxBoxW = Math.max(maxBoxW, 260);
      }
    }
    return Math.max(maxBoxW, 240);
  });

  const isHabitatProfile =
    numTiers === 3 && tierWidths[0] === 195 && tierWidths[1] === 660 && tierWidths[2] === 210;

  const endpointTierMap = new Map<string, number>();
  for (let i = 0; i < doc.tiers.length; i++) {
    const tier = doc.tiers[i]!;
    endpointTierMap.set(tier.id, i);
    for (const item of tier.items) {
      if ('grid' in item || 'branch' in item || 'cards' in item) {
        const box = item as PlatformBox;
        endpointTierMap.set(box.id, i);
        endpointTierMap.set(`${tier.id}.${box.id}`, i);
        const subCards = [
          ...(box.cards ?? []),
          ...(box.grid?.cards ?? []),
          ...(box.branch?.cards ?? []),
        ];
        for (const c of subCards) {
          endpointTierMap.set(c.id, i);
          endpointTierMap.set(`${box.id}.${c.id}`, i);
          endpointTierMap.set(`${tier.id}.${box.id}.${c.id}`, i);
        }
      } else {
        const card = item as PlatformCard;
        endpointTierMap.set(card.id, i);
        endpointTierMap.set(`${tier.id}.${card.id}`, i);
      }
    }
  }

  const getTierIndex = (ep: string): number | undefined => {
    if (endpointTierMap.has(ep)) return endpointTierMap.get(ep);
    for (const [key, idx] of endpointTierMap) {
      if (key.endsWith(`.${ep}`)) return idx;
    }
    return undefined;
  };

  const colXs: number[] = [];
  let curColX = 50;
  for (let i = 0; i < numTiers; i++) {
    colXs.push(curColX);
    let gutter = isHabitatProfile ? (i === 0 ? 105 : 100) : 110;
    if (i < numTiers - 1 && !isHabitatProfile) {
      for (const bus of doc.buses) {
        if (bus.label) {
          const fromList = Array.isArray(bus.from) ? bus.from : [bus.from];
          const toList = Array.isArray(bus.to) ? bus.to : [bus.to];
          const fromTier = fromList.map(getTierIndex).find((idx) => idx !== undefined);
          const toTier = toList.map(getTierIndex).find((idx) => idx !== undefined);
          if (fromTier === i && toTier === i + 1) {
            const badgeW = Math.max(36, bus.label.length * 6.5 + 16);
            gutter = Math.max(gutter, badgeW + 80);
          }
        }
      }
    }
    curColX += tierWidths[i]! + gutter;
  }

  // Content width from tiers
  const lastTierRight =
    numTiers > 0 ? (colXs[numTiers - 1] ?? 50) + (tierWidths[numTiers - 1] ?? 200) : 50;
  let maxContentRight = lastTierRight;
  if (!isHabitatProfile) {
    for (const bus of doc.buses) {
      const fromList = Array.isArray(bus.from) ? bus.from : [bus.from];
      const toList = Array.isArray(bus.to) ? bus.to : [bus.to];
      const fromTier = fromList.map(getTierIndex).find((idx) => idx !== undefined);
      // If same-tier downstream fan-out in the last tier, the rail routes down the right margin
      if (fromTier === numTiers - 1 && toList.length > 1) {
        const badgeW = bus.label ? Math.max(36, bus.label.length * 6.5 + 16) : 0;
        const railRight = lastTierRight + 20 + (bus.label ? 30 + badgeW / 2 : 10);
        maxContentRight = Math.max(maxContentRight, railRight);
      }
    }
  }
  const tiersRequiredW = maxContentRight + 50;

  // Header content widths
  let legendRequiredW = 0;
  if (doc.legend && doc.legend.length > 0) {
    let legX = 50;
    for (const item of doc.legend) {
      const itemWidth = 16 + item.label.length * 6.8;
      legX += Math.max(120, itemWidth + 24);
    }
    legendRequiredW = legX + 30;
  }

  const titleRequiredW = doc.title ? 50 + doc.title.length * 13.5 + 160 : 0;
  const figureRequiredW = doc.figure ? 50 + doc.figure.length * 7.5 + 160 : 0;
  const descRequiredW = doc.desc ? 50 + doc.desc.length * 7.5 + 50 : 0;

  const canvasW = isHabitatProfile
    ? 1380
    : Math.max(tiersRequiredW, legendRequiredW, titleRequiredW, figureRequiredW, descRequiredW, 500);

  // Compute dynamic tier starting Y based on header contents
  let headerContentBottom = 40;
  if (doc.figure) headerContentBottom += 26;
  if (doc.title) headerContentBottom += 32;
  if (doc.desc) headerContentBottom += 28;
  if (doc.legend && doc.legend.length > 0) headerContentBottom += 26;

  const tierY = isHabitatProfile ? 175 : Math.max(100, headerContentBottom + 35);

  // Compute dynamic canvas height based on contents
  let maxTierBottom = 0;
  for (const t of doc.tiers) {
    const boxes = t.items.filter(
      (it): it is PlatformBox => 'grid' in it || 'branch' in it || 'cards' in it,
    );
    const simpleCards = t.items.filter(
      (it): it is PlatformCard => !('grid' in it) && !('branch' in it) && !('cards' in it),
    );
    let curY = tierY + 24;
    if (simpleCards.length > 0) {
      const cardH = simpleCards.some((c) => !!c.subtitle) ? 54 : 46;
      curY += simpleCards.length * (cardH + 14) + (boxes.length > 0 ? 10 : 0);
    }
    for (const b of boxes) {
      if (b.grid) {
        const cols = b.grid.columns || 3;
        const rows = Math.ceil(b.grid.cards.length / cols);
        const gridH = rows > 0 ? rows * 56 + (rows - 1) * 10 : 0;
        const routing = (b.cards ?? []).find((c) => c.id === 'routing') ?? b.cards?.[0];
        const boxH = Math.max(160, 36 + gridH + (routing ? 70 : 0) + 16);
        curY += boxH + 20;
      } else if (b.branch || b.id === 'cdc') {
        curY = Math.max(curY, isHabitatProfile ? tierY + 310 : curY + 10) + 150;
      } else {
        const boxCards = b.cards ?? [];
        const cardH = boxCards.some((c) => !!c.subtitle) ? 52 : 46;
        const cardsH = boxCards.length * cardH + Math.max(0, boxCards.length - 1) * 12;
        const boxH = Math.max(90, 38 + cardsH + 16);
        curY += boxH + 20;
      }
    }
    maxTierBottom = Math.max(maxTierBottom, curY);
  }
  const canvasH = isHabitatProfile ? 780 : Math.max(260, maxTierBottom + 40);

  // Background with dot pattern
  if (theme.palette.background !== '') {
    elements.push({
      type: 'rect',
      bounds: { x: 0, y: 0, width: canvasW, height: canvasH },
      fill: colors.canvasBg,
      stroke: 'none',
      strokeWidth: 0,
    });
  }

  elements.push({
    type: 'rect',
    bounds: { x: 0, y: 0, width: canvasW, height: canvasH },
    fill: 'url(#platform-dots)',
    stroke: 'none',
    strokeWidth: 0,
  });

  // ─── Header ─────────────────────────────────────────────────────────────────
  let curY = 40;

  if (doc.figure) {
    elements.push(
      p.text(doc.figure.toUpperCase(), 50, curY, 11, colors.figureText, { weight: 'bold' }),
    );
    curY += 26;
  }

  if (doc.title) {
    elements.push(p.text(doc.title, 50, curY + 6, 22, colors.titleText, { weight: 'bold' }));
    curY += 32;
  }

  if (doc.desc) {
    elements.push(p.text(doc.desc, 50, curY + 4, 13, colors.descText));
    curY += 28;
  }

  // Pause button badge (Top right)
  const btnX = canvasW - 130;
  const btnY = 36;
  elements.push(
    p.rect({ x: btnX, y: btnY, width: 80, height: 28 }, colors.pauseBg, colors.pauseBorder, 1.5, {
      rx: 6,
    }),
  );
  elements.push(
    p.rect(
      { x: btnX + 16, y: btnY + 9, width: 2.5, height: 10 },
      colors.pauseText,
      colors.pauseText,
      0,
    ),
  );
  elements.push(
    p.rect(
      { x: btnX + 21, y: btnY + 9, width: 2.5, height: 10 },
      colors.pauseText,
      colors.pauseText,
      0,
    ),
  );
  elements.push(
    p.text('Pause', btnX + 48, btnY + 18, 12, colors.pauseText, {
      weight: 'bold',
      anchor: 'middle',
    }),
  );

  // Legend (Requests, Responses, Changes)
  if (doc.legend && doc.legend.length > 0) {
    let legX = 50;
    const legY = curY + 8;
    for (const item of doc.legend) {
      if (item.shape === 'square') {
        const stroke = colors.isDark ? '#93c5fd' : '#1d4ed8';
        elements.push(
          p.rect({ x: legX, y: legY - 8, width: 10, height: 10 }, item.color, stroke, 1.2, {
            rx: 1.5,
          }),
        );
      } else if (item.shape === 'circle') {
        const stroke = colors.isDark ? '#a7f3d0' : '#047857';
        elements.push(p.circle({ x: legX + 5, y: legY - 3 }, 5, item.color, stroke, 1.2));
      } else if (item.shape === 'diamond') {
        const stroke = colors.isDark ? '#ddd6fe' : '#6d28d9';
        elements.push(
          p.path(
            `M ${legX + 5} ${legY - 9} L ${legX + 10} ${legY - 3} L ${legX + 5} ${legY + 3} L ${legX} ${legY - 3} Z`,
            stroke,
            1.2,
            { fill: item.color },
          ),
        );
      }
      elements.push(
        p.text(item.label, legX + 16, legY, 11.5, colors.primaryText, { weight: 'bold' }),
      );
      const itemWidth = 16 + item.label.length * 6.8;
      legX += Math.max(120, itemWidth + 24);
    }
  }

  // ─── Tiers & Node Placement ─────────────────────────────────────────────────
  const nodeMap = new Map<string, PlacedNode>();

  function registerPlacedNode(id: string, bounds: Rect) {
    const node: PlacedNode = {
      id,
      bounds,
      center: { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 },
      left: { x: bounds.x, y: bounds.y + bounds.height / 2 },
      right: { x: bounds.x + bounds.width, y: bounds.y + bounds.height / 2 },
      top: { x: bounds.x + bounds.width / 2, y: bounds.y },
      bottom: { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height },
    };
    nodeMap.set(id, node);
    anchors[id] = {
      bounds,
      ports: {
        N: node.top,
        S: node.bottom,
        E: node.right,
        W: node.left,
      },
    };
    return node;
  }

  // ─── Tiers & Node Placement ─────────────────────────────────────────────────
  const tierCardMap = new Map<string, PlacedNode[]>();

  interface TierLayoutInfo {
    tier: PlatformTier;
    colX: number;
    colW: number;
    simpleCards: PlatformCard[];
    boxes: PlatformBox[];
  }

  const tierInfos: TierLayoutInfo[] = doc.tiers.map((t, i) => ({
    tier: t,
    colX: colXs[i] ?? 50,
    colW: tierWidths[i] ?? 200,
    simpleCards: t.items.filter(
      (it): it is PlatformCard => !('grid' in it) && !('branch' in it) && !('cards' in it),
    ),
    boxes: t.items.filter(
      (it): it is PlatformBox => 'grid' in it || 'branch' in it || 'cards' in it,
    ),
  }));

  // 1. Render each tier
  for (const info of tierInfos) {
    const { tier, colX, colW, simpleCards, boxes } = info;
    const cardsList: PlacedNode[] = [];
    tierCardMap.set(tier.id, cardsList);

    elements.push(
      p.text(tier.title.toUpperCase(), colX + colW / 2, tierY, 11, colors.tierTitle, {
        weight: 'bold',
        anchor: 'middle',
      }),
    );

    let curItemY = tierY + 24;

    // Render simple cards
    if (simpleCards.length > 0) {
      const cardH = simpleCards.some((c) => !!c.subtitle) ? 54 : 46;
      const gap = 14;
      simpleCards.forEach((card, idx) => {
        const y = curItemY + idx * (cardH + gap);
        const b: Rect = { x: colX, y, width: colW, height: cardH };
        const placed = registerPlacedNode(card.id, b);
        registerPlacedNode(`${tier.id}.${card.id}`, b);
        cardsList.push(placed);

        elements.push(p.rect(b, colors.cardBg, colors.cardBorder, 1.5, { rx: 6 }));
        drawIcon(
          elements,
          p,
          card.icon ?? (card.subtitle ? 'database' : 'client'),
          b.x + 12,
          b.y + (card.subtitle ? 18 : 14),
          colors.cardIcon,
        );
        elements.push(
          p.text(
            card.title,
            b.x + 38,
            b.y + (card.subtitle ? 24 : 27),
            card.subtitle ? 12 : 13,
            colors.cardTitle,
            { weight: 'bold' },
          ),
        );
        if (card.subtitle) {
          elements.push(p.text(card.subtitle, b.x + 38, b.y + 40, 10.5, colors.cardSubtitle));
        }
      });
      curItemY += simpleCards.length * (cardH + gap) + (boxes.length > 0 ? 10 : 0);
    }

    // Render boxes
    for (const box of boxes) {
      if (box.grid) {
        const gridCols = box.grid.columns || 3;
        const colGap = 12;
        const rowGap = 10;
        const cellW = (colW - 32 - (gridCols - 1) * colGap) / gridCols;
        const cellH = 56;
        const gridStartX = colX + 16;
        const gridStartY = curItemY + 36;
        const gridRows = Math.ceil(box.grid.cards.length / gridCols);
        const gridHeight = gridRows > 0 ? gridRows * cellH + (gridRows - 1) * rowGap : 0;

        const routingCard = (box.cards ?? []).find((c) => c.id === 'routing') ?? box.cards?.[0];
        const rH = routingCard ? 54 : 0;
        const routingGap = routingCard ? 16 : 0;
        const boxH =
          isHabitatProfile && gridRows <= 2
            ? 250
            : Math.max(160, 36 + gridHeight + (routingCard ? routingGap + rH : 0) + 16);
        const boxBounds: Rect = { x: colX, y: curItemY, width: colW, height: boxH };
        registerPlacedNode(box.id, boxBounds);
        registerPlacedNode(`${tier.id}.${box.id}`, boxBounds);

        // Outer Habitat Container
        elements.push(p.rect(boxBounds, colors.habitatBg, colors.habitatBorder, 1.8, { rx: 8 }));
        elements.push(
          p.text(box.title, colX + colW / 2, curItemY + 22, 13, colors.habitatTitle, {
            weight: 'bold',
            anchor: 'middle',
          }),
        );

        // Capability Grid
        box.grid.cards.forEach((card, idx) => {
          const col = idx % gridCols;
          const row = Math.floor(idx / gridCols);
          const cx = gridStartX + col * (cellW + colGap);
          const cy = gridStartY + row * (cellH + rowGap);
          const cb: Rect = { x: cx, y: cy, width: cellW, height: cellH };
          const placed = registerPlacedNode(card.id, cb);
          registerPlacedNode(`${box.id}.${card.id}`, cb);
          registerPlacedNode(`${tier.id}.${box.id}.${card.id}`, cb);
          cardsList.push(placed);

          elements.push(p.rect(cb, colors.gridCellBg, colors.gridCellBorder, 1.3, { rx: 6 }));
          elements.push(
            p.text(card.title, cx + 12, cy + 22, 11.5, colors.primaryText, { weight: 'bold' }),
          );
          if (card.subtitle) {
            elements.push(p.text(card.subtitle, cx + 12, cy + 40, 10, colors.secondaryText));
          }
        });

        // Spanning Routing Bar at bottom
        if (routingCard) {
          const rW = colW - 32;
          const rH = 54;
          const rx = colX + 16;
          const ry = curItemY + boxH - rH - 16;
          const rb: Rect = { x: rx, y: ry, width: rW, height: rH };
          const placed = registerPlacedNode(routingCard.id, rb);
          registerPlacedNode(`${box.id}.${routingCard.id}`, rb);
          registerPlacedNode(`${tier.id}.${box.id}.${routingCard.id}`, rb);
          cardsList.push(placed);

          elements.push(p.rect(rb, colors.routingBg, colors.routingBorder, 1.3, { rx: 6 }));
          elements.push(
            p.text(routingCard.title, rx + 16, ry + 22, 12, colors.routingTitle, {
              weight: 'bold',
            }),
          );
          if (routingCard.subtitle) {
            elements.push(
              p.text(routingCard.subtitle, rx + 16, ry + 40, 10.5, colors.routingSubtitle),
            );
          }
        }
        curItemY += boxH + 20;
      } else if (box.branch || box.id === 'cdc') {
        const cdcW = Math.min(230, colW);
        const cdcH = 50;
        const cdcX = colX + (colW - cdcW) / 2;
        const cdcY = isHabitatProfile ? Math.max(curItemY, tierY + 310) : curItemY + 10;
        const cdcBounds: Rect = { x: cdcX, y: cdcY, width: cdcW, height: cdcH };
        const placedBox = registerPlacedNode(box.id, cdcBounds);
        registerPlacedNode(`${tier.id}.${box.id}`, cdcBounds);
        cardsList.push(placedBox);

        elements.push(p.rect(cdcBounds, colors.cdcBg, colors.cdcBorder, 1.5, { rx: 6 }));
        drawIcon(elements, p, box.icon ?? 'cdc', cdcX + 12, cdcY + 16, colors.cardIcon);
        elements.push(
          p.text(box.title, cdcX + 38, cdcY + 22, 12, colors.cardTitle, { weight: 'bold' }),
        );
        if (box.subtitle) {
          elements.push(p.text(box.subtitle, cdcX + 38, cdcY + 38, 10, colors.cardSubtitle));
        }

        // Branch cards
        if (box.branch) {
          const bCards = box.branch.cards;
          const bW = 136;
          const bH = 46;
          const bGap = 14;
          const totalBW = bCards.length * bW + (bCards.length - 1) * bGap;
          const startBX = colX + (colW - totalBW) / 2;
          const bY = cdcY + 90;

          bCards.forEach((card, idx) => {
            const bx = startBX + idx * (bW + bGap);
            const bb: Rect = { x: bx, y: bY, width: bW, height: bH };
            const placed = registerPlacedNode(card.id, bb);
            registerPlacedNode(`${box.id}.${card.id}`, bb);
            registerPlacedNode(`${tier.id}.${box.id}.${card.id}`, bb);
            cardsList.push(placed);

            elements.push(p.rect(bb, colors.cardBg, colors.cardBorder, 1.5, { rx: 6 }));
            drawIcon(elements, p, card.icon ?? card.id, bx + 12, bY + 14, colors.cardIcon);
            elements.push(
              p.text(card.title, bx + 36, bY + 28, 11.5, colors.cardTitle, { weight: 'bold' }),
            );
          });
          curItemY = bY + bH + 20;
        } else {
          curItemY = cdcY + cdcH + 20;
        }
      } else {
        // Plain container box with stacked cards (e.g. cluster, service group, or custom node box)
        const boxCards = box.cards ?? [];
        const cardH = boxCards.some((c) => !!c.subtitle) ? 52 : 46;
        const gap = 12;
        const cardsH = boxCards.length * cardH + Math.max(0, boxCards.length - 1) * gap;
        const boxH = Math.max(90, 38 + cardsH + 16);
        const boxBounds: Rect = { x: colX, y: curItemY, width: colW, height: boxH };
        const placedBox = registerPlacedNode(box.id, boxBounds);
        registerPlacedNode(`${tier.id}.${box.id}`, boxBounds);
        cardsList.push(placedBox);

        elements.push(p.rect(boxBounds, colors.habitatBg, colors.habitatBorder, 1.5, { rx: 8 }));
        elements.push(
          p.text(box.title, colX + colW / 2, curItemY + 22, 12.5, colors.habitatTitle, {
            weight: 'bold',
            anchor: 'middle',
          }),
        );

        let cardY = curItemY + 38;
        boxCards.forEach((c) => {
          const cb: Rect = { x: colX + 16, y: cardY, width: colW - 32, height: cardH };
          const placed = registerPlacedNode(c.id, cb);
          registerPlacedNode(`${box.id}.${c.id}`, cb);
          registerPlacedNode(`${tier.id}.${box.id}.${c.id}`, cb);
          cardsList.push(placed);

          elements.push(p.rect(cb, colors.cardBg, colors.cardBorder, 1.3, { rx: 6 }));
          drawIcon(
            elements,
            p,
            c.icon ?? (c.subtitle ? 'database' : 'server'),
            cb.x + 12,
            cb.y + (c.subtitle ? 18 : 14),
            colors.cardIcon,
          );
          elements.push(
            p.text(
              c.title,
              cb.x + 38,
              cb.y + (c.subtitle ? 23 : 26),
              c.subtitle ? 11.5 : 12.5,
              colors.cardTitle,
              { weight: 'bold' },
            ),
          );
          if (c.subtitle) {
            elements.push(p.text(c.subtitle, cb.x + 38, cb.y + 39, 10, colors.cardSubtitle));
          }
          cardY += cardH + gap;
        });
        curItemY += boxH + 20;
      }
    }
  }

  // ─── Generalized Bus Routing Engine ─────────────────────────────────────────

  function resolveEndpointNodes(spec: string | readonly string[]): PlacedNode[] {
    const list = Array.isArray(spec) ? spec : [spec];
    const out: PlacedNode[] = [];
    for (const item of list) {
      if (tierCardMap.has(item)) {
        out.push(...tierCardMap.get(item)!);
        continue;
      }
      const n = nodeMap.get(item);
      if (n) {
        out.push(n);
        continue;
      }
      for (const [k, v] of nodeMap) {
        if (k.endsWith(`.${item}`)) {
          out.push(v);
          break;
        }
      }
    }
    return out;
  }

  for (const bus of doc.buses) {
    const fromNodes = resolveEndpointNodes(bus.from);
    const toNodes = resolveEndpointNodes(bus.to);
    if (fromNodes.length === 0 || toNodes.length === 0) {
      const fromStr = Array.isArray(bus.from) ? bus.from.join(', ') : bus.from;
      const toStr = Array.isArray(bus.to) ? bus.to.join(', ') : bus.to;
      console.warn(
        `[triton/platform] Warning: Unmatched bus endpoint in "${fromStr} --> ${toStr}". One or more endpoints could not be resolved and was skipped.`,
      );
      continue;
    }

    const anim = bus.animation ?? 'stream';
    const isAnim = anim !== 'none';
    const tokenShape = bus.tokenShape ?? doc.legend?.[2]?.shape ?? 'diamond';
    const tokenColor = bus.tokenColor ?? doc.legend?.[2]?.color ?? '#8b5cf6';

    // Case 1: Downstream branch (source node above target cards)
    const isDownstream =
      fromNodes.length === 1 &&
      toNodes.length > 1 &&
      toNodes.every((t) => t.top.y > fromNodes[0]!.bottom.y);

    if (isDownstream) {
      const src = fromNodes[0]!;
      const minBX = Math.min(...toNodes.map((t) => t.top.x));
      const maxBX = Math.max(...toNodes.map((t) => t.top.x));
      const isHorizSeparated = maxBX - minBX >= 50;

      if (isHorizSeparated) {
        const srcX = src.bottom.x;
        const bYs = toNodes.map((t) => t.top);
        const minTgtTopY = Math.min(...toNodes.map((t) => t.top.y));
        const branchRailY = Math.min(src.bottom.y + 24, minTgtTopY - 10);

        // Stem from source
        elements.push(
          p.path(`M ${srcX} ${src.bottom.y} V ${branchRailY}`, colors.busLine, colors.busLineWidth),
        );

        // Horizontal branch rail
        elements.push(
          p.path(
            `M ${minBX + 8} ${branchRailY} H ${maxBX - 8}`,
            colors.busLine,
            colors.busLineWidth,
          ),
        );

        // Drops into each card with rounded bends
        for (const pt of bYs) {
          if (pt.x < srcX) {
            elements.push(
              p.path(
                `M ${pt.x + 8} ${branchRailY} Q ${pt.x} ${branchRailY} ${pt.x} ${branchRailY + 8} V ${pt.y}`,
                colors.busLine,
                colors.busLineWidth,
              ),
            );
          } else if (pt.x > srcX) {
            elements.push(
              p.path(
                `M ${pt.x - 8} ${branchRailY} Q ${pt.x} ${branchRailY} ${pt.x} ${branchRailY + 8} V ${pt.y}`,
                colors.busLine,
                colors.busLineWidth,
              ),
            );
          } else {
            elements.push(
              p.path(`M ${pt.x} ${branchRailY} V ${pt.y}`, colors.busLine, colors.busLineWidth),
            );
          }
          addTokenBead(elements, p, tokenShape, pt.x, branchRailY + 12, tokenColor, colors.isDark);
        }

        // Token beads along branch rail
        addTokenBead(
          elements,
          p,
          tokenShape,
          (minBX + srcX) / 2 - 40,
          branchRailY,
          tokenColor,
          colors.isDark,
        );
        addTokenBead(
          elements,
          p,
          tokenShape,
          (minBX + srcX) / 2 + 30,
          branchRailY,
          tokenColor,
          colors.isDark,
        );
        addTokenBead(
          elements,
          p,
          tokenShape,
          (maxBX + srcX) / 2 - 30,
          branchRailY,
          tokenColor,
          colors.isDark,
        );
        addTokenBead(
          elements,
          p,
          tokenShape,
          (maxBX + srcX) / 2 + 40,
          branchRailY,
          tokenColor,
          colors.isDark,
        );
        if (bus.label) {
          addBusLabel(elements, p, bus.label, srcX, branchRailY, colors);
        }
        continue;
      } else {
        // Vertically stacked target cards in the same column (Issue #5 fix)
        // Route down the right column margin rather than cutting through cards
        const railX = src.right.x + 20;
        const targetYs = toNodes.map((t) => t.right.y);
        const minY = Math.min(...targetYs);
        const maxY = Math.max(...targetYs);

        elements.push(
          p.path(
            `M ${src.right.x} ${src.right.y} H ${railX - 8} Q ${railX} ${src.right.y} ${railX} ${src.right.y + 8} V ${maxY - 8}`,
            colors.busLine,
            colors.busLineWidth,
            { ...(isAnim ? { animated: anim } : {}) },
          ),
        );

        for (const ty of targetYs) {
          elements.push(
            p.path(
              `M ${railX} ${ty - 8} Q ${railX} ${ty} ${railX - 8} ${ty} H ${src.right.x}`,
              colors.busLine,
              colors.busLineWidth,
            ),
          );
          addTokenBead(elements, p, tokenShape, railX, ty, tokenColor, colors.isDark);
        }

        if (bus.label) {
          addBusLabel(elements, p, bus.label, railX, (src.right.y + minY) / 2, colors);
        }
        continue;
      }
    }

    // Case 2: Vertical Pipeline (Single source directly above single target)
    const isVerticalPipeline =
      fromNodes.length === 1 && toNodes.length === 1 && toNodes[0]!.top.y > fromNodes[0]!.bottom.y;

    if (isVerticalPipeline) {
      const src = fromNodes[0]!;
      const tgt = toNodes[0]!;
      const connY1 = src.bottom.y;
      const connY2 = tgt.top.y;
      const cdcX = tgt.top.x;

      elements.push(
        p.path(`M ${cdcX} ${connY1} L ${cdcX} ${connY2}`, colors.busLine, colors.busLineWidth, {
          ...(isAnim ? { animated: anim } : {}),
        }),
      );
      addTokenBead(elements, p, tokenShape, cdcX, (connY1 + connY2) / 2, tokenColor, colors.isDark);
      if (bus.label) {
        addBusLabel(elements, p, bus.label, cdcX, (connY1 + connY2) / 2, colors);
      }
      continue;
    }

    // Case 2b: Multi-to-Multi Dual-Rail Bus (Multiple sources on left to multiple targets on right)
    const isMultiToMulti = fromNodes.length > 1 && toNodes.length > 1;

    if (isMultiToMulti) {
      const maxSrcX = Math.max(...fromNodes.map((s) => s.right.x));
      const minTgtX = Math.min(...toNodes.map((t) => t.left.x));

      if (minTgtX > maxSrcX) {
        const gutterW = minTgtX - maxSrcX;
        let railGatherX = maxSrcX + gutterW * 0.35;
        let railDistributeX = minTgtX - gutterW * 0.35;

        // The label badge floats over the bridge between the two rails; widen
        // the rail separation when needed so the badge never covers a rail.
        if (bus.label) {
          const badgeW = busBadgeWidth(bus.label);
          const midX = (maxSrcX + minTgtX) / 2;
          const gather = Math.max(maxSrcX + 14, midX - badgeW / 2 - 12);
          const distribute = Math.min(minTgtX - 14, midX + badgeW / 2 + 12);
          if (distribute - gather >= badgeW + 20) {
            railGatherX = gather;
            railDistributeX = distribute;
          }
        }

        const sourceYs = fromNodes.map((s) => s.right.y);
        const targetYs = toNodes.map((t) => t.left.y);
        const minSrcY = Math.min(...sourceYs);
        const maxSrcY = Math.max(...sourceYs);
        const minTgtY = Math.min(...targetYs);
        const maxTgtY = Math.max(...targetYs);

        const bridgeY = (minSrcY + maxSrcY + minTgtY + maxTgtY) / 4;

        // 1. Gathering stubs from sources into railGatherX
        for (const cy of sourceYs) {
          if (cy < bridgeY) {
            elements.push(
              p.path(
                `M ${maxSrcX} ${cy} H ${railGatherX - 8} Q ${railGatherX} ${cy} ${railGatherX} ${cy + 8}`,
                colors.busLine,
                colors.busLineWidth,
              ),
            );
          } else if (cy > bridgeY) {
            elements.push(
              p.path(
                `M ${maxSrcX} ${cy} H ${railGatherX - 8} Q ${railGatherX} ${cy} ${railGatherX} ${cy - 8}`,
                colors.busLine,
                colors.busLineWidth,
              ),
            );
          } else {
            elements.push(
              p.path(`M ${maxSrcX} ${cy} H ${railGatherX}`, colors.busLine, colors.busLineWidth),
            );
          }
        }

        // 2. Gathering vertical trunk (spans every stub tip plus the bridge)
        const srcTips = sourceYs.map((cy) =>
          cy < bridgeY ? cy + 8 : cy > bridgeY ? cy - 8 : cy,
        );
        elements.push(
          p.path(
            `M ${railGatherX} ${Math.min(bridgeY, ...srcTips)} V ${Math.max(bridgeY, ...srcTips)}`,
            colors.busLine,
            colors.busLineWidth,
          ),
        );

        // 3. Central horizontal bridging bus
        elements.push(
          p.path(
            `M ${railGatherX} ${bridgeY} L ${railDistributeX} ${bridgeY}`,
            colors.busLine,
            colors.busLineWidth,
            { ...(isAnim ? { animated: anim } : {}) },
          ),
        );

        // 4. Distribution vertical trunk (spans every stub tip plus the bridge)
        const tgtTips = targetYs.map((sy) =>
          sy < bridgeY ? sy + 8 : sy > bridgeY ? sy - 8 : sy,
        );
        elements.push(
          p.path(
            `M ${railDistributeX} ${Math.min(bridgeY, ...tgtTips)} V ${Math.max(bridgeY, ...tgtTips)}`,
            colors.busLine,
            colors.busLineWidth,
          ),
        );

        // 5. Distribution stubs into targets
        for (const sy of targetYs) {
          if (sy < bridgeY) {
            elements.push(
              p.path(
                `M ${railDistributeX} ${sy + 8} Q ${railDistributeX} ${sy} ${railDistributeX + 8} ${sy} H ${minTgtX}`,
                colors.busLine,
                colors.busLineWidth,
              ),
            );
          } else if (sy > bridgeY) {
            elements.push(
              p.path(
                `M ${railDistributeX} ${sy - 8} Q ${railDistributeX} ${sy} ${railDistributeX + 8} ${sy} H ${minTgtX}`,
                colors.busLine,
                colors.busLineWidth,
              ),
            );
          } else {
            elements.push(
              p.path(
                `M ${railDistributeX} ${sy} H ${minTgtX}`,
                colors.busLine,
                colors.busLineWidth,
              ),
            );
          }
        }

        // Beads on gathering stubs & bridge
        const b1 = doc.legend?.[0] ?? { shape: 'square' as const, color: '#3b82f6' };
        const b2 = doc.legend?.[1] ?? { shape: 'circle' as const, color: '#10b981' };
        sourceYs.forEach((sy, i) => {
          const item = i % 2 === 0 ? b1 : b2;
          addTokenBead(elements, p, item.shape, railGatherX - 25, sy, item.color, colors.isDark);
        });

        // Beads on bridge
        addTokenBead(
          elements,
          p,
          tokenShape,
          (railGatherX + railDistributeX) / 2,
          bridgeY,
          tokenColor,
          colors.isDark,
        );

        targetYs.forEach((ty, i) => {
          const item = i % 2 === 0 ? b2 : b1;
          addTokenBead(
            elements,
            p,
            item.shape,
            railDistributeX + 25,
            ty,
            item.color,
            colors.isDark,
          );
        });

        // Bus label on the bridge
        if (bus.label) {
          addBusLabel(
            elements,
            p,
            bus.label,
            (railGatherX + railDistributeX) / 2,
            bridgeY,
            colors,
          );
        }
        continue;
      } else {
        console.warn(
          `[triton/platform] Warning: Bus "${Array.isArray(bus.from) ? bus.from.join(', ') : bus.from} --> ${Array.isArray(bus.to) ? bus.to.join(', ') : bus.to}" (${fromNodes.length} -> ${toNodes.length} nodes) has unsupported multi-to-many geometry and was skipped.`,
        );
        continue;
      }
    }

    // Case 3: Horizontal Fan-In (Multiple sources on left converging into single target on right)
    const isFanIn =
      fromNodes.length > 1 &&
      toNodes.length === 1 &&
      toNodes[0]!.left.x > Math.max(...fromNodes.map((s) => s.right.x));

    if (isFanIn) {
      const tgt = toNodes[0]!;
      const targetX = tgt.left.x;
      const targetY = tgt.left.y;
      const maxSrcX = Math.max(...fromNodes.map((s) => s.right.x));
      const railX = isHabitatProfile
        ? 295
        : bus.label
          ? maxSrcX + 35
          : maxSrcX + (targetX - maxSrcX) * 0.45;

      const sourceYs = fromNodes.map((c) => c.right.y);

      for (const cy of sourceYs) {
        if (cy < targetY) {
          elements.push(
            p.path(
              `M ${maxSrcX} ${cy} H ${railX - 8} Q ${railX} ${cy} ${railX} ${cy + 8}`,
              colors.busLine,
              colors.busLineWidth,
            ),
          );
        } else if (cy > targetY) {
          elements.push(
            p.path(
              `M ${maxSrcX} ${cy} H ${railX - 8} Q ${railX} ${cy} ${railX} ${cy - 8}`,
              colors.busLine,
              colors.busLineWidth,
            ),
          );
        } else {
          elements.push(
            p.path(`M ${maxSrcX} ${cy} H ${railX}`, colors.busLine, colors.busLineWidth),
          );
        }
      }

      // Vertical trunk — spans every stub tip and the ingress junction so the
      // gather never shows gaps or dangling stub ends.
      const tips = sourceYs.map((cy) => (cy < targetY ? cy + 8 : cy > targetY ? cy - 8 : cy));
      const hasLevelStub = tips.some((t) => Math.abs(t - targetY) < 0.5);
      const trunkTop = Math.min(targetY, ...tips);
      const trunkBottom = Math.max(targetY, ...tips);
      const cornerTop = !hasLevelStub && targetY <= trunkTop + 0.01;
      const cornerBottom = !hasLevelStub && targetY >= trunkBottom - 0.01;
      elements.push(
        p.path(
          `M ${railX} ${cornerTop ? targetY + 8 : trunkTop} V ${cornerBottom ? targetY - 8 : trunkBottom}`,
          colors.busLine,
          colors.busLineWidth,
        ),
      );

      // Main ingress trunk line into target (rounded bend where it corners)
      const ingressPath = cornerBottom
        ? `M ${railX} ${targetY - 8} Q ${railX} ${targetY} ${railX + 8} ${targetY} H ${targetX}`
        : cornerTop
          ? `M ${railX} ${targetY + 8} Q ${railX} ${targetY} ${railX + 8} ${targetY} H ${targetX}`
          : `M ${railX} ${targetY} L ${targetX} ${targetY}`;
      elements.push(
        p.path(ingressPath, colors.busLine, colors.busLineWidth, {
          ...(isAnim ? { animated: anim } : {}),
        }),
      );

      // Beads on stubs
      const b1 = doc.legend?.[0] ?? { shape: 'square' as const, color: '#3b82f6' };
      const b2 = doc.legend?.[1] ?? { shape: 'circle' as const, color: '#10b981' };
      sourceYs.forEach((sy, i) => {
        const item = i % 2 === 0 ? b1 : b2;
        addTokenBead(elements, p, item.shape, railX - 35, sy, item.color, colors.isDark);
      });

      // Beads traveling on main trunk
      addTokenBead(elements, p, b1.shape, railX + 22, targetY, b1.color, colors.isDark);
      addTokenBead(elements, p, b2.shape, railX + 42, targetY, b2.color, colors.isDark);
      addTokenBead(elements, p, b2.shape, railX + 54, targetY, b2.color, colors.isDark);

      if (bus.label) {
        addBusLabel(elements, p, bus.label, (railX + targetX) / 2, targetY, colors);
      }
      continue;
    }

    // Case 4: Horizontal Fan-Out (Single source on left branching into multiple targets on right)
    const isFanOut =
      fromNodes.length === 1 &&
      toNodes.length > 1 &&
      Math.min(...toNodes.map((t) => t.left.x)) > fromNodes[0]!.right.x;

    if (isFanOut) {
      const src = fromNodes[0]!;
      const exitX = src.right.x;
      const startY = src.right.y;
      const minTgtX = Math.min(...toNodes.map((t) => t.left.x));
      const railX = isHabitatProfile
        ? 1060
        : bus.label
          ? minTgtX - 35
          : exitX + (minTgtX - exitX) * 0.5;

      const targetYs = toNodes.map((c) => c.left.y);
      const tips = targetYs.map((sy) => (sy < startY ? sy + 8 : sy > startY ? sy - 8 : sy));
      const hasLevelStub = tips.some((t) => Math.abs(t - startY) < 0.5);
      const trunkTop = Math.min(startY, ...tips);
      const trunkBottom = Math.max(startY, ...tips);
      const cornerTop = !hasLevelStub && startY <= trunkTop + 0.01;
      const cornerBottom = !hasLevelStub && startY >= trunkBottom - 0.01;

      // Main trunk (rounded bend where it corners into the rail)
      const egressPath = cornerBottom
        ? `M ${exitX} ${startY} H ${railX - 8} Q ${railX} ${startY} ${railX} ${startY - 8}`
        : cornerTop
          ? `M ${exitX} ${startY} H ${railX - 8} Q ${railX} ${startY} ${railX} ${startY + 8}`
          : `M ${exitX} ${startY} L ${railX} ${startY}`;
      elements.push(
        p.path(egressPath, colors.busLine, colors.busLineWidth, {
          ...(isAnim ? { animated: anim } : {}),
        }),
      );

      // Vertical trunk — spans every stub tip and the egress junction so the
      // distribution never shows gaps or dangling stub ends.
      elements.push(
        p.path(
          `M ${railX} ${cornerTop ? startY + 8 : trunkTop} V ${cornerBottom ? startY - 8 : trunkBottom}`,
          colors.busLine,
          colors.busLineWidth,
        ),
      );

      // Fan-out stubs with rounded corners
      for (const sy of targetYs) {
        if (sy < startY) {
          elements.push(
            p.path(
              `M ${railX} ${sy + 8} Q ${railX} ${sy} ${railX + 8} ${sy} H ${minTgtX}`,
              colors.busLine,
              colors.busLineWidth,
            ),
          );
        } else if (sy > startY) {
          elements.push(
            p.path(
              `M ${railX} ${sy - 8} Q ${railX} ${sy} ${railX + 8} ${sy} H ${minTgtX}`,
              colors.busLine,
              colors.busLineWidth,
            ),
          );
        } else {
          elements.push(
            p.path(`M ${railX} ${sy} H ${minTgtX}`, colors.busLine, colors.busLineWidth),
          );
        }
      }

      // Beads on egress bus
      const b1 = doc.legend?.[0] ?? { shape: 'square' as const, color: '#3b82f6' };
      const b2 = doc.legend?.[1] ?? { shape: 'circle' as const, color: '#10b981' };
      addTokenBead(elements, p, b2.shape, exitX + 20, startY, b2.color, colors.isDark);
      addTokenBead(elements, p, b1.shape, exitX + 34, startY, b1.color, colors.isDark);
      addTokenBead(elements, p, b1.shape, exitX + 48, startY, b1.color, colors.isDark);

      if (targetYs[1] !== undefined)
        addTokenBead(elements, p, b2.shape, railX + 18, targetYs[1]!, b2.color, colors.isDark);
      if (targetYs[2] !== undefined)
        addTokenBead(elements, p, b1.shape, railX + 18, targetYs[2]!, b1.color, colors.isDark);

      if (bus.label) {
        addBusLabel(elements, p, bus.label, (exitX + railX) / 2, startY, colors);
      }
      continue;
    }

    // Case 5: Horizontal Point-to-Point (Single source to single target)
    if (fromNodes.length === 1 && toNodes.length === 1) {
      const src = fromNodes[0]!;
      const tgt = toNodes[0]!;
      if (tgt.left.x > src.right.x) {
        // Detect intervening cards (nodes in intervening tiers)
        const intervening = Array.from(nodeMap.values()).filter(
          (n) =>
            n.id !== src.id &&
            n.id !== tgt.id &&
            n.bounds.x > src.right.x + 10 &&
            n.bounds.x + n.bounds.width < tgt.left.x - 10,
        );

        const midX = (src.right.x + tgt.left.x) / 2;
        const straightY = src.right.y;

        const hasCollision = intervening.some(
          (n) =>
            (straightY >= n.bounds.y - 8 &&
              straightY <= n.bounds.y + n.bounds.height + 8 &&
              n.bounds.x < tgt.left.x &&
              n.bounds.x + n.bounds.width > src.right.x) ||
            (midX >= n.bounds.x - 8 &&
              midX <= n.bounds.x + n.bounds.width + 8 &&
              Math.max(src.right.y, tgt.left.y) >= n.bounds.y - 8 &&
              Math.min(src.right.y, tgt.left.y) <= n.bounds.y + n.bounds.height + 8),
        );

        if (hasCollision && intervening.length > 0) {
          // Obstacle-aware bypass routing (Issue #2 fix)
          const maxInterveningBottom = Math.max(
            ...intervening.map((n) => n.bounds.y + n.bounds.height),
          );
          const minInterveningTop = Math.min(...intervening.map((n) => n.bounds.y));

          const useTop =
            (src.right.y + tgt.left.y) / 2 <= (minInterveningTop + maxInterveningBottom) / 2;
          const bypassY = useTop
            ? Math.min(tierY - 14, minInterveningTop - 24)
            : Math.min(canvasH - 30, maxInterveningBottom + 24);

          const g1X = src.right.x + 20;
          const g2X = tgt.left.x - 20;
          const sign1 = bypassY > src.right.y ? 1 : -1;
          const sign2 = tgt.left.y > bypassY ? 1 : -1;

          elements.push(
            p.path(
              `M ${src.right.x} ${src.right.y} H ${g1X - 8} Q ${g1X} ${src.right.y} ${g1X} ${src.right.y + sign1 * 8} V ${bypassY - sign1 * 8} Q ${g1X} ${bypassY} ${g1X + 8} ${bypassY} H ${g2X - 8} Q ${g2X} ${bypassY} ${g2X} ${bypassY + sign2 * 8} V ${tgt.left.y - sign2 * 8} Q ${g2X} ${tgt.left.y} ${g2X + 8} ${tgt.left.y} H ${tgt.left.x}`,
              colors.busLine,
              colors.busLineWidth,
              { ...(isAnim ? { animated: anim } : {}) },
            ),
          );

          addTokenBead(
            elements,
            p,
            tokenShape,
            (g1X + g2X) / 2,
            bypassY,
            tokenColor,
            colors.isDark,
          );
          if (bus.label) {
            addBusLabel(elements, p, bus.label, (g1X + g2X) / 2, bypassY, colors);
          }
          continue;
        }

        if (Math.abs(tgt.left.y - src.right.y) < 4) {
          elements.push(
            p.path(
              `M ${src.right.x} ${src.right.y} H ${tgt.left.x}`,
              colors.busLine,
              colors.busLineWidth,
              { ...(isAnim ? { animated: anim } : {}) },
            ),
          );
        } else {
          const dy = tgt.left.y - src.right.y;
          const sign = dy > 0 ? 1 : -1;
          elements.push(
            p.path(
              `M ${src.right.x} ${src.right.y} H ${midX - 8} Q ${midX} ${src.right.y} ${midX} ${src.right.y + sign * 8} V ${tgt.left.y - sign * 8} Q ${midX} ${tgt.left.y} ${midX + 8} ${tgt.left.y} H ${tgt.left.x}`,
              colors.busLine,
              colors.busLineWidth,
              { ...(isAnim ? { animated: anim } : {}) },
            ),
          );
        }
        addTokenBead(
          elements,
          p,
          tokenShape,
          (src.right.x + tgt.left.x) / 2,
          (src.right.y + tgt.left.y) / 2,
          tokenColor,
          colors.isDark,
        );
        if (bus.label) {
          addBusLabel(
            elements,
            p,
            bus.label,
            (src.right.x + tgt.left.x) / 2,
            (src.right.y + tgt.left.y) / 2,
            colors,
          );
        }
      }
    }
  }

  const scene: Scene = {
    viewBox: { x: 0, y: 0, width: canvasW, height: canvasH },
    background: theme.palette.background === '' ? '' : colors.canvasBg,
    elements,
    defs,
  };

  return { scene, anchors };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Visible gap kept between a bus label badge and any wire, bead, or card. */
const BADGE_CLEARANCE = 3.5;

function rectsOverlap(a: Rect, b: Rect): boolean {
  return (
    a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y
  );
}

/**
 * Bounding boxes for one SVG path's line segments. Curves are boxed
 * conservatively (control points included plus a small slack), so a badge that
 * clears these boxes clears the painted stroke.
 */
export function pathObstacleBoxes(d: string, inflate: number): Rect[] {
  const out: Rect[] = [];
  const tokens = d.trim().split(/[\s,]+/);
  const num = (i: number): number => Number(tokens[i]);
  const seg = (x1: number, y1: number, x2: number, y2: number, extra = 0): void => {
    const g = inflate + extra;
    out.push({
      x: Math.min(x1, x2) - g,
      y: Math.min(y1, y2) - g,
      width: Math.abs(x2 - x1) + 2 * g,
      height: Math.abs(y2 - y1) + 2 * g,
    });
  };
  let i = 0;
  let cx = 0;
  let cy = 0;
  while (i < tokens.length) {
    const cmd = tokens[i++];
    if (cmd === 'M') {
      cx = num(i++);
      cy = num(i++);
    } else if (cmd === 'L') {
      const x = num(i++);
      const y = num(i++);
      seg(cx, cy, x, y);
      cx = x;
      cy = y;
    } else if (cmd === 'H') {
      const x = num(i++);
      seg(cx, cy, x, cy);
      cx = x;
    } else if (cmd === 'V') {
      const y = num(i++);
      seg(cx, cy, cx, y);
      cy = y;
    } else if (cmd === 'Q') {
      const qx = num(i++);
      const qy = num(i++);
      const x = num(i++);
      const y = num(i++);
      seg(cx, cy, qx, qy, 1.5);
      seg(qx, qy, x, y, 1.5);
      cx = x;
      cy = y;
    } else if (cmd === 'C') {
      const x1 = num(i++);
      const y1 = num(i++);
      const x2 = num(i++);
      const y2 = num(i++);
      const x = num(i++);
      const y = num(i++);
      seg(cx, cy, x1, y1, 1.5);
      seg(x1, y1, x2, y2, 1.5);
      seg(x2, y2, x, y, 1.5);
      cx = x;
      cy = y;
    } else if (cmd === 'A') {
      const x = num(i + 5);
      const y = num(i + 6);
      i += 7;
      seg(cx, cy, x, y, 1.5);
      cx = x;
      cy = y;
    } else if (cmd === 'Z' || cmd === 'z') {
      // Closed shape — nothing to add.
    } else {
      // Unknown command: stop rather than desynchronize the parser.
      break;
    }
  }
  return out;
}

/**
 * Obstacle boxes for every wire, bead, card, and badge drawn so far. Large
 * enclosing boxes and canvas backgrounds are skipped — badges may straddle
 * container frames, matching historical behaviour.
 */
export function collectObstacles(
  elements: readonly SceneElement[],
  margin = BADGE_CLEARANCE,
): Rect[] {
  const out: Rect[] = [];
  for (const el of elements) {
    if (el.type === 'rect') {
      const b = el.bounds;
      if (b.width > 220 && b.height > 85) continue;
      const g = el.strokeWidth / 2 + margin;
      out.push({ x: b.x - g, y: b.y - g, width: b.width + 2 * g, height: b.height + 2 * g });
    } else if (el.type === 'circle') {
      const g = el.radius + el.strokeWidth / 2 + margin;
      out.push({ x: el.center.x - g, y: el.center.y - g, width: 2 * g, height: 2 * g });
    } else if (el.type === 'path') {
      out.push(...pathObstacleBoxes(el.d, el.strokeWidth / 2 + margin));
    }
  }
  return out;
}

function busBadgeWidth(text: string): number {
  const padH = 8;
  const charWidth = 6.4;
  return Math.max(36, text.length * charWidth + padH * 2);
}

/**
 * Place a bus label badge near the point (x, y) on the wire it labels.
 *
 * The badge is opaque, so it must never sit on top of a connector: a wire
 * disappearing behind a badge reads as a cut line and makes the badge borders
 * look broken. Candidates are tried nearest-first — floating just above the
 * wire (the design default), mirrored below it, then slid sideways clear of
 * vertical rails — and the first position that touches nothing wins.
 */
function addBusLabel(
  elements: SceneElement[],
  p: ReturnType<typeof pen>,
  text: string,
  x: number,
  y: number,
  colors: ReturnType<typeof resolvePlatformColors>,
) {
  const badgeW = busBadgeWidth(text);
  const badgeH = 18;

  const obstacles = collectObstacles(elements);
  const blocked = (cx: number, cy: number): boolean => {
    const r: Rect = { x: cx - badgeW / 2, y: cy - badgeH / 2, width: badgeW, height: badgeH };
    return obstacles.some((o) => rectsOverlap(r, o));
  };

  const candidates: Point[] = [];
  for (const dy of [-20, 20, -34, 34]) {
    for (const dx of [
      0,
      -(badgeW / 2 + 14),
      badgeW / 2 + 14,
      -(badgeW / 2 + 28),
      badgeW / 2 + 28,
    ]) {
      candidates.push({ x: x + dx, y: y + dy });
    }
  }
  // Last resorts: above / below the local wire bundle (thin obstacles only,
  // so card frames do not drag the badge into unrelated space).
  const bundle = obstacles.filter(
    (o) => o.width <= 20 && o.x < x + badgeW && o.x + o.width > x - badgeW,
  );
  if (bundle.length > 0) {
    const minY = Math.min(...bundle.map((o) => o.y));
    const maxY = Math.max(...bundle.map((o) => o.y + o.height));
    candidates.push({ x, y: minY - badgeH / 2 - BADGE_CLEARANCE });
    candidates.push({ x, y: maxY + badgeH / 2 + BADGE_CLEARANCE });
  }

  const spot = candidates.find((c) => !blocked(c.x, c.y)) ?? { x, y: y - 20 };

  elements.push(
    p.rect(
      { x: spot.x - badgeW / 2, y: spot.y - badgeH / 2, width: badgeW, height: badgeH },
      colors.cardBg,
      colors.cardBorder,
      1.2,
      { rx: 4 },
    ),
  );
  elements.push(
    p.text(text, spot.x, spot.y + 3.5, 9.5, colors.cardTitle, {
      weight: 'bold',
      anchor: 'middle',
    }),
  );
}

function addTokenBead(
  elements: SceneElement[],
  p: ReturnType<typeof pen>,
  shape: 'square' | 'circle' | 'diamond',
  cx: number,
  cy: number,
  color: string,
  isDark = false,
) {
  if (shape === 'square') {
    const stroke = isDark ? '#93c5fd' : '#1d4ed8';
    elements.push(
      p.rect({ x: cx - 4, y: cy - 4, width: 8, height: 8 }, color, stroke, 1.2, { rx: 1.5 }),
    );
  } else if (shape === 'circle') {
    const stroke = isDark ? '#a7f3d0' : '#047857';
    elements.push(p.circle({ x: cx, y: cy }, 4, color, stroke, 1.2));
  } else if (shape === 'diamond') {
    const stroke = isDark ? '#ddd6fe' : '#6d28d9';
    elements.push(
      p.path(
        `M ${cx} ${cy - 5} L ${cx + 5} ${cy} L ${cx} ${cy + 5} L ${cx - 5} ${cy} Z`,
        stroke,
        1.2,
        { fill: color },
      ),
    );
  }
}

function drawIcon(
  elements: SceneElement[],
  p: ReturnType<typeof pen>,
  icon: string,
  x: number,
  y: number,
  stroke = '#0f172a',
) {
  const name = icon.toLowerCase();

  if (name.includes('openai') || name.includes('gpt')) {
    // OpenAI pinwheel / flower glyph
    elements.push(p.circle({ x: x + 9, y: y + 9 }, 8, 'none', stroke, 1.2));
    elements.push(p.circle({ x: x + 9, y: y + 9 }, 4, 'none', stroke, 1.2));
  } else if (name.includes('api') || name.includes('fork')) {
    // Fork / branching glyph
    elements.push(p.circle({ x: x + 5, y: y + 5 }, 2.5, 'none', stroke, 1.2));
    elements.push(p.circle({ x: x + 13, y: y + 4 }, 2.5, 'none', stroke, 1.2));
    elements.push(p.circle({ x: x + 13, y: y + 14 }, 2.5, 'none', stroke, 1.2));
    elements.push(
      p.path(
        `M ${x + 5} ${y + 8} V ${y + 14} M ${x + 5} ${y + 8} Q ${x + 9} ${y + 8} ${x + 13} ${y + 6}`,
        stroke,
        1.2,
      ),
    );
  } else if (name.includes('codex') || name.includes('robot')) {
    // Robot head glyph
    elements.push(
      p.rect({ x: x + 2, y: y + 3, width: 14, height: 12 }, 'none', stroke, 1.2, { rx: 3 }),
    );
    elements.push(p.circle({ x: x + 6, y: y + 8 }, 1.5, stroke, stroke, 1));
    elements.push(p.circle({ x: x + 12, y: y + 8 }, 1.5, stroke, stroke, 1));
    elements.push(p.path(`M ${x + 9} ${y + 3} V ${y}`, stroke, 1.2));
  } else if (
    name.includes('database') ||
    name.includes('db') ||
    name.includes('cosmos') ||
    name.includes('nanobase')
  ) {
    // Cylinder database glyph
    elements.push(
      p.rect({ x: x + 2, y: y + 2, width: 14, height: 14 }, 'none', stroke, 1.2, { rx: 3 }),
    );
    elements.push(
      p.path(`M ${x + 2} ${y + 7} Q ${x + 9} ${y + 9} ${x + 16} ${y + 7}`, stroke, 1.2),
    );
    elements.push(
      p.path(`M ${x + 2} ${y + 11} Q ${x + 9} ${y + 13} ${x + 16} ${y + 11}`, stroke, 1.2),
    );
  } else if (name.includes('lightning') || name.includes('valkey') || name.includes('cache')) {
    // Lightning bolt glyph
    elements.push(
      p.path(
        `M ${x + 10} ${y} L ${x + 4} ${y + 9} H ${x + 9} L ${x + 7} ${y + 18} L ${x + 15} ${y + 8} H ${x + 10} Z`,
        stroke,
        1.2,
        { fill: 'none' },
      ),
    );
  } else if (name.includes('cube') || name.includes('blob') || name.includes('storage')) {
    // Isometric 3D box glyph
    elements.push(
      p.path(
        `M ${x + 9} ${y + 1} L ${x + 16} ${y + 5} L ${x + 9} ${y + 9} L ${x + 2} ${y + 5} Z`,
        stroke,
        1.2,
        { fill: 'none' },
      ),
    );
    elements.push(
      p.path(
        `M ${x + 2} ${y + 5} V ${y + 13} L ${x + 9} ${y + 17} V ${y + 9} M ${x + 16} ${y + 5} V ${y + 13} L ${x + 9} ${y + 17}`,
        stroke,
        1.2,
      ),
    );
  } else if (name.includes('cdc')) {
    // CDC branch network glyph
    elements.push(p.circle({ x: x + 4, y: y + 4 }, 2, 'none', stroke, 1.2));
    elements.push(p.circle({ x: x + 14, y: y + 4 }, 2, 'none', stroke, 1.2));
    elements.push(p.circle({ x: x + 9, y: y + 14 }, 2, 'none', stroke, 1.2));
    elements.push(
      p.path(
        `M ${x + 4} ${y + 6} L ${x + 8} ${y + 12} M ${x + 14} ${y + 6} L ${x + 10} ${y + 12}`,
        stroke,
        1.2,
      ),
    );
  } else if (name.includes('cloud')) {
    // Cloud glyph
    elements.push(
      p.path(
        `M ${x + 4} ${y + 13} H ${x + 14} A 2.5 2.5 0 0 0 ${x + 14} ${y + 8} A 3.5 3.5 0 0 0 ${x + 7} ${y + 8} A 2.5 2.5 0 0 0 ${x + 4} ${y + 13} Z`,
        stroke,
        1.2,
        { fill: 'none' },
      ),
    );
  } else if (
    name.includes('shield') ||
    name.includes('lock') ||
    name.includes('auth') ||
    name.includes('security')
  ) {
    // Shield glyph
    elements.push(
      p.path(
        `M ${x + 9} ${y + 2} L ${x + 15} ${y + 5} V ${y + 9} Q ${x + 15} ${y + 15} ${x + 9} ${y + 17} Q ${x + 3} ${y + 15} ${x + 3} ${y + 9} V ${y + 5} Z`,
        stroke,
        1.2,
        { fill: 'none' },
      ),
    );
  } else if (name.includes('queue') || name.includes('kafka') || name.includes('stream')) {
    // Event queue buffer glyph
    elements.push(p.circle({ x: x + 5, y: y + 9 }, 2, stroke, stroke, 1));
    elements.push(p.circle({ x: x + 9, y: y + 9 }, 2, stroke, stroke, 1));
    elements.push(p.circle({ x: x + 13, y: y + 9 }, 2, stroke, stroke, 1));
    elements.push(
      p.path(`M ${x + 2} ${y + 4} H ${x + 16} M ${x + 2} ${y + 14} H ${x + 16}`, stroke, 1.2),
    );
  } else if (
    name.includes('globe') ||
    name.includes('web') ||
    name.includes('browser') ||
    name.includes('client')
  ) {
    // Globe glyph
    elements.push(p.circle({ x: x + 9, y: y + 9 }, 7, 'none', stroke, 1.2));
    elements.push(
      p.path(
        `M ${x + 2} ${y + 9} H ${x + 16} M ${x + 9} ${y + 2} Q ${x + 5} ${y + 9} ${x + 9} ${y + 16} M ${x + 9} ${y + 2} Q ${x + 13} ${y + 9} ${x + 9} ${y + 16}`,
        stroke,
        1.1,
      ),
    );
  } else {
    // Server rack / generic box glyph
    elements.push(
      p.rect({ x: x + 2, y: y + 2, width: 14, height: 14 }, 'none', stroke, 1.2, { rx: 2 }),
    );
    elements.push(
      p.path(`M ${x + 2} ${y + 6} H ${x + 16} M ${x + 2} ${y + 11} H ${x + 16}`, stroke, 1.2),
    );
  }
}
