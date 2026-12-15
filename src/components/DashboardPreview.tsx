import type { Project } from "../data/content";

const DashboardPreview = ({ project, view }: { project: Project; view: string }) => {
  const workflow = project.workflows[view];

  return (
    <div aria-label={`${project.name} ${view} product flow`} className="product-flow-panel rounded-2xl border border-white/10 bg-ink p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="product-flow-title text-xs font-medium uppercase tracking-widest">Product flow</p>
        <span className="rounded-full bg-lime/15 px-3 py-1 text-xs font-medium text-lime">{view} view</span>
      </div>
      <p className="product-flow-summary mt-3 max-w-md text-sm leading-6">{workflow.summary}</p>
      <ol className="mt-6 space-y-3">
        {workflow.steps.map((step, index) => (
          <li key={step.title} className="product-flow-step flex items-start gap-4 rounded-xl p-4">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime text-sm font-semibold text-ink">
              {index + 1}
            </span>
            <div className="min-w-0 pt-0.5">
              <p className="product-flow-step-title text-sm font-semibold">{step.title}</p>
              <p className="product-flow-detail mt-1 text-xs leading-5">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default DashboardPreview;
