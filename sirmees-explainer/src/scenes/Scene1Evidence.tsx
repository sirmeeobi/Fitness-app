import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BRAND, C} from '../brand';
import {ONSCREEN} from '../script';
import {FPS} from '../timing';
import {Glow, Limb, Arrow} from '../figures/parts';
import {easeOut, prog, pulse} from '../anim';
import {Card} from '../components/Card';
import {Headline} from '../components/Headline';

const SWAP = 3.95; // seconds: statement A → B (local) — lines up with the voiceover line starting at 8.0 s

const Label: React.FC<{x: number; y: number; children: string; size?: number; anchor?: 'start' | 'middle'; color?: string; weight?: number; op?: number; italic?: boolean}> = ({
  x, y, children, size = 32, anchor = 'start', color = C.inkSoft, weight = 700, op = 1, italic,
}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={BRAND.fonts.heading} fontWeight={weight} fontSize={size} fill={color} opacity={op} fontStyle={italic ? 'italic' : 'normal'}>
    {children}
  </text>
);

const Person: React.FC<{x: number; y: number; s: number; color: string; op: number}> = ({x, y, s, color, op}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <circle cx={0} cy={-8} r={7} fill={color} />
    <path d="M -12 14 Q -12 1 0 1 Q 12 1 12 14 Z" fill={color} />
  </g>
);

/** 1 · The evidence (4–14 s). No counters: numbers are only the ones in the brief. */
export const Scene1Evidence: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const isA = t < SWAP;
  const aOut = 1 - prog(f, SWAP - 0.35, 0.35);
  const bIn = prog(f, SWAP + 0.1, 0.6);
  const note = prog(f, SWAP + 1.2, 0.7);

  // 19 trial tiles, appearing in sequence (no count-up)
  const tiles = Array.from({length: 19}, (_, i) => ({col: i % 5, row: Math.floor(i / 5), i}));
  const crowdCols = 10, crowdRows = 8;
  return (
    <>
      {isA ? (
        <Headline title={ONSCREEN.evidenceA.title} body={ONSCREEN.evidenceA.body} titleSize={64} bodySize={58} delay={0.15} />
      ) : (
        <Headline
          title={<>Short, targeted desk exercise was <span style={{color: C.accent}}>linked to</span> less neck and shoulder pain.</>}
          titleSize={58}
          delay={0.1}
        />
      )}
      <Card wall={false}>
        {/* ── statement A visuals ── */}
        <g opacity={aOut}>
          <g opacity={prog(f, 0.2, 0.6)}>
            <rect x={250} y={36} width={460} height={58} rx={29} fill={C.primarySoft} />
            <Label x={480} y={76} anchor="middle" size={30} color={C.primaryDark} weight={800}>Scientific Reports · 2026</Label>
          </g>
          {tiles.map(({col, row, i}) => {
            const a = prog(f, 0.5 + i * 0.07, 0.4);
            const x = 72 + col * 78, y = 160 + row * 78;
            return (
              <g key={i} opacity={a} transform={`translate(${x} ${y + (1 - a) * 12}) scale(${0.8 + 0.2 * a})`}>
                <rect width={66} height={66} rx={15} fill={C.primary} opacity={0.12 + 0.88 * (a > 0.99 ? 1 : a)} />
                <path d="M 18 33 L 28 43 L 47 21" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            );
          })}
          <Label x={72} y={560} size={40} color={C.ink} weight={800} op={prog(f, 1.6, 0.5)}>trials</Label>
          {Array.from({length: crowdCols * crowdRows}, (_, n) => {
            const c = n % crowdCols, r = Math.floor(n / crowdCols);
            const a = prog(f, 1.4 + (c + r) * 0.06, 0.5);
            const hue = (c * 7 + r * 13) % 3;
            return <Person key={n} x={506 + c * 42} y={186 + r * 44} s={1} op={a} color={hue === 0 ? C.primary : hue === 1 ? C.chair : C.accent} />;
          })}
          <Label x={506} y={560} size={40} color={C.ink} weight={800} op={prog(f, 2.2, 0.5)}>desk workers</Label>
        </g>
        {/* ── statement B visuals ── */}
        <g opacity={bIn}>
          {(() => {
            const calm = prog(f, SWAP + 2.2, 1.6);
            const gl = 0.6 + 0.4 * pulse(f, 1.2);
            // left: short, targeted desk exercise (band pull-apart icon)
            // right: less neck and shoulder pain
            return (
              <g>
                <rect x={44} y={150} width={330} height={330} rx={36} fill={C.cardWall} />
                <rect x={586} y={150} width={330} height={330} rx={36} fill={C.cardWall} />
                {/* band icon */}
                <g transform="translate(209 318)">
                  <circle cx={-96} cy={0} r={22} fill={C.skin} />
                  <circle cx={96} cy={0} r={22} fill={C.skin} />
                  <path d="M -96 0 Q 0 -44 96 0" fill="none" stroke={C.band} strokeWidth={11} strokeLinecap="round" />
                  <path d="M -96 0 Q 0 44 96 0" fill="none" stroke={C.band} strokeWidth={11} strokeLinecap="round" />
                  <Arrow from={[-120, -76]} to={[-168, -76]} color={C.accent} w={8} head={20} />
                  <Arrow from={[120, -76]} to={[168, -76]} color={C.accent} w={8} head={20} />
                </g>
                {/* neck + shoulders icon */}
                <g transform="translate(751 330)">
                  <Glow cx={0} cy={-16} rx={118} ry={84} a={gl * (1 - calm)} />
                  <Glow cx={0} cy={-16} rx={118} ry={84} a={0.9 * calm} calm />
                  <path d="M -112 90 Q -112 20 -44 8 L 44 8 Q 112 20 112 90 Z" fill={C.top} />
                  <Limb p={[[0, 12], [0, -34]]} w={42} color={C.skin} />
                  <circle cx={0} cy={-76} r={44} fill={C.skin} />
                  <path d="M -44 -78 Q -48 -128 0 -124 Q 48 -128 44 -78 Q 24 -104 0 -102 Q -24 -104 -44 -78 Z" fill={C.hair} />
                  <g opacity={calm}>
                    <circle cx={96} cy={-92} r={26} fill="#2DBE9C" />
                    <path d="M 84 -92 L 93 -83 L 109 -102" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </g>
                {/* association, not causation */}
                <Arrow from={[392, 318]} to={[568, 318]} color={C.inkSoft} w={7} head={20} dash="3 14" />
                <Label x={480} y={284} anchor="middle" size={32} color={C.inkSoft} weight={800}>linked to</Label>
                <Label x={209} y={532} anchor="middle" size={34} color={C.ink} weight={800}>short, targeted</Label>
                <Label x={209} y={574} anchor="middle" size={34} color={C.ink} weight={800}>desk exercise</Label>
                <Label x={751} y={532} anchor="middle" size={34} color={C.ink} weight={800}>less neck and</Label>
                <Label x={751} y={574} anchor="middle" size={34} color={C.ink} weight={800}>shoulder pain</Label>
              </g>
            );
          })()}
        </g>
        {/* honest footnote */}
        <g opacity={note}>
          <Label x={480} y={652} anchor="middle" size={31} italic weight={500} color={C.inkSoft}>{ONSCREEN.evidenceNote}</Label>
        </g>
      </Card>
    </>
  );
};
