// Decorative network: a handful of nodes with one highlighted shortest path,
// a nod to operations research. Purely visual, hidden from assistive tech.
const nodes: [number, number][] = [
  [24, 150], [92, 62], [104, 214], [176, 128], [214, 34],
  [238, 236], [300, 96], [318, 192], [392, 140],
];
const edges: [number, number][] = [
  [0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5],
  [4, 6], [3, 6], [5, 7], [6, 7], [6, 8], [7, 8], [3, 7],
];
const path = [0, 1, 3, 6, 8];
const onPath = (a: number, b: number) => {
  const i = path.indexOf(a);
  return i !== -1 && (path[i + 1] === b || path[i - 1] === b);
};

export default function HeroGraph() {
  return (
    <svg className="hero-graph" viewBox="0 0 416 270" aria-hidden="true" focusable="false">
      {edges.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          className={onPath(a, b) ? "hero-graph-path" : "hero-graph-edge"}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle
          key={i}
          className={path.includes(i) ? "hero-graph-node is-on-path" : "hero-graph-node"}
          cx={x}
          cy={y}
          r={i === 0 || i === nodes.length - 1 ? 7 : 5}
        />
      ))}
      <text className="hero-graph-label" x={nodes[0][0]} y={nodes[0][1] + 26} textAnchor="middle">s</text>
      <text className="hero-graph-label" x={nodes[8][0]} y={nodes[8][1] + 26} textAnchor="middle">t</text>
    </svg>
  );
}
