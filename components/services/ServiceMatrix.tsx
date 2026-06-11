'use client';

import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitHeading } from '@/components/ui/SplitHeading';
import { CoreEngineeringBlock } from './CoreEngineeringBlock';
import { BlueprintStudioBlock } from './BlueprintStudioBlock';
import { IntelligenceUnitBlock } from './IntelligenceUnitBlock';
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
              text="A unified studio. Four operating layers."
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

        <div className="grid auto-rows-fr grid-cols-1 gap-5 lg:grid-cols-6">
          <CoreEngineeringBlock />
          <BlueprintStudioBlock />
          <IntelligenceUnitBlock />
          <ScaleOperationsBlock />
        </div>
      </div>
    </section>
  );
}
