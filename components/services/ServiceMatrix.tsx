'use client';

import { motion } from 'framer-motion';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitHeading } from '@/components/ui/SplitHeading';
import { CoreEngineeringBlock } from './CoreEngineeringBlock';
import { BlueprintStudioBlock } from './BlueprintStudioBlock';
import { IntelligenceUnitBlock } from './IntelligenceUnitBlock';
import { GrowthStackBlock } from './GrowthStackBlock';
import { DataInsightBlock } from './DataInsightBlock';
import { ScaleOperationsBlock } from './ScaleOperationsBlock';

export function ServiceMatrix() {
  return (
    <section
      id="capabilities"
      className="relative isolate overflow-hidden bg-ink-950 py-28 sm:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-bg opacity-[0.18]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1/3 left-1/2 h-[680px] w-[680px] -translate-x-1/2 rounded-full opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(189,160,84,0.12) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <SectionLabel index="CT / 002" title="Service Matrix" />
            <SplitHeading
              as="h2"
              text="A unified studio. Two architectural categories."
              splitBy="word"
              className="mt-6 font-display text-fluid-3xl font-medium leading-[1.05] tracking-tight text-slate-150 text-balance"
            />
          </div>
          <p className="max-w-md text-fluid-sm leading-relaxed text-slate-250/75 md:text-right">
            From the first wireframe to the last deploy, every layer is
            engineered, instrumented, and accountable to a single architectural
            standard.
          </p>
        </div>

        <CategoryDivider
          index="Category 01"
          title="Core Architecture & Design"
          sub="Web · Mobile · Custom Software · UI/UX"
        />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-6">
          <CoreEngineeringBlock />
          <BlueprintStudioBlock />
        </div>

        <CategoryDivider
          index="Category 02"
          title="Automation, Analytics & Optimization"
          sub="AI · Growth Stack · Business Intelligence · Infrastructure"
          className="mt-20"
        />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-6">
          <IntelligenceUnitBlock />
          <GrowthStackBlock />
          <DataInsightBlock />
          <ScaleOperationsBlock />
        </div>
      </div>
    </section>
  );
}

function CategoryDivider({
  index,
  title,
  sub,
  className = '',
}: {
  index: string;
  title: string;
  sub: string;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-8 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between ${className}`}
    >
      <div className="flex items-center gap-4">
        <span className="font-mono text-[10px] uppercase tracking-ultra text-gold-500/70">
          {index}
        </span>
        <span className="h-px w-10 bg-gradient-to-r from-gold-500/70 to-transparent" />
        <h3 className="font-display text-fluid-lg font-medium tracking-tight text-gold-100">
          {title}
        </h3>
      </div>
      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-450">
        {sub}
      </span>
    </motion.div>
  );
}
