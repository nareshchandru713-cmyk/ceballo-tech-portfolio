'use client';

import { motion } from 'framer-motion';
import { BentoCard, BentoHeader } from './BentoCard';

const NODES = [
  { x: 18, y: 50, label: 'Stripe', kind: 'pay' },
  { x: 32, y: 24, label: 'Twilio', kind: 'msg' },
  { x: 32, y: 76, label: 'OpenAI', kind: 'ai' },
  { x: 50, y: 50, label: 'Ceballo Core', kind: 'core' },
  { x: 68, y: 24, label: 'Postgres', kind: 'db' },
  { x: 68, y: 76, label: 'S3 / R2', kind: 'store' },
  { x: 82, y: 50, label: 'Edge CDN', kind: 'edge' },
];

const EDGES: Array<[number, number]> = [
  [0, 3],
  [1, 3],
  [2, 3],
  [3, 4],
  [3, 5],
  [3, 6],
  [1, 4],
  [2, 5],
];

export function ScaleOperationsBlock() {
  return (
    <BentoCard className="lg:col-span-6" index={3}>
      <div className="flex h-full flex-col gap-6 lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-col gap-4">
          <BentoHeader
            eyebrow="04 / Scale & Reliability"
            title="Infrastructure where APIs lock safely into orchestrated flow."
          />
          <p className="max-w-md text-fluid-sm leading-relaxed text-slate-250/75">
            Zero-downtime database management, cloud scaling, and API
            synchronization — payment gateways, messaging, and storage layers
            engineered into a single coherent control plane.
          </p>
          <div className="mt-2 grid grid-cols-2 gap-3 text-fluid-xs sm:max-w-md">
            {[
              { k: 'Cloud', v: 'AWS · GCP · Cloudflare' },
              { k: 'Data', v: 'Postgres · Redis · Vector' },
              { k: 'Observe', v: 'OTel · Grafana · Sentry' },
              { k: 'Pay', v: 'Stripe · Razorpay · UPI' },
            ].map((m) => (
              <div
                key={m.k}
                className="border-l border-gold-500/20 pl-3"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-gold-100/80">
                  {m.k}
                </div>
                <div className="text-slate-250/80">{m.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative h-64 w-full max-w-lg lg:h-72">
          <NodeMap />
        </div>
      </div>
    </BentoCard>
  );
}

function NodeMap() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="sc-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F1E2A6" />
          <stop offset="100%" stopColor="#bda054" />
        </linearGradient>
        <radialGradient id="sc-core" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#F1E2A6" />
          <stop offset="65%" stopColor="#bda054" />
          <stop offset="100%" stopColor="#7A6230" />
        </radialGradient>
      </defs>

      <g stroke="rgba(189,160,84,0.06)" strokeWidth="0.15">
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 10} x2="100" y2={i * 10} />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2="100" />
        ))}
      </g>

      {EDGES.map(([a, b], i) => {
        const A = NODES[a];
        const B = NODES[b];
        return (
          <motion.line
            key={i}
            x1={A.x}
            y1={A.y}
            x2={B.x}
            y2={B.y}
            stroke="url(#sc-gold)"
            strokeWidth="0.35"
            strokeDasharray="1.6 1.6"
            opacity="0.55"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.55 }}
            viewport={{ once: true }}
            transition={{
              duration: 1.2,
              delay: 0.15 + i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        );
      })}

      {EDGES.map(([a, b], i) => {
        const A = NODES[a];
        const B = NODES[b];
        return (
          <motion.circle
            key={`p${i}`}
            r="0.7"
            fill="#F1E2A6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: [0, 1, 0] }}
            viewport={{ once: false }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'easeInOut',
            }}
          >
            <animate
              attributeName="cx"
              values={`${A.x};${B.x}`}
              dur="2.4s"
              repeatCount="indefinite"
              begin={`${i * 0.4}s`}
            />
            <animate
              attributeName="cy"
              values={`${A.y};${B.y}`}
              dur="2.4s"
              repeatCount="indefinite"
              begin={`${i * 0.4}s`}
            />
          </motion.circle>
        );
      })}

      {NODES.map((n, i) => {
        const isCore = n.kind === 'core';
        return (
          <motion.g
            key={n.label}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.05 + i * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <circle
              cx={n.x}
              cy={n.y}
              r={isCore ? 4 : 2.2}
              fill={isCore ? 'url(#sc-core)' : '#0B132B'}
              stroke="url(#sc-gold)"
              strokeWidth={isCore ? 0.5 : 0.35}
            />
            {isCore && (
              <circle
                cx={n.x}
                cy={n.y}
                r="6"
                fill="none"
                stroke="url(#sc-gold)"
                strokeWidth="0.3"
                opacity="0.5"
              >
                <animate
                  attributeName="r"
                  values="4;9;4"
                  dur="2.6s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.6;0;0.6"
                  dur="2.6s"
                  repeatCount="indefinite"
                />
              </circle>
            )}
            <text
              x={n.x}
              y={n.y + (isCore ? 7 : 5)}
              textAnchor="middle"
              fontSize="2.2"
              fill="#CBD5E0"
              opacity="0.85"
              fontFamily="ui-monospace,monospace"
            >
              {n.label}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}
