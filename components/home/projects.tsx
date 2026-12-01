import { SectionBar } from '#components/section-bar';
import type { Project } from '#lib/content';

/** Shows ordered project cards with their repository links. */
export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id='projects' aria-labelledby='projects-title'>
      <SectionBar headingId='projects-title' number='01' title='Projects'>
        {projects.length ? (
          <ul className='grid gap-5 px-5 pb-5 border-b border-line md:grid-cols-3'>
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </ul>
        ) : (
          <p className='border-b border-line bg-surface px-gutter py-5.5 text-muted'>
            No projects yet.
          </p>
        )}
      </SectionBar>
    </section>
  );
}

const ProjectCard = ({ project }: { project: Project }) => {
  const url = new URL(project.href);

  return (
    <li className='min-w-0 perspective-midrange'>
      <a
        className='group block transition-[transform,scale,color] duration-250 origin-[50%_50%] hover:scale-102 hover:transform-[rotate3d(1,0,0,10deg)]'
        href={project.href}
      >
        <div className='flex h-full flex-col gap-2 px-5 py-4 wrap-anywhere focus-visible:-outline-offset-3 border border-line group-hover:border-fg/20 bg-radial-[at_bottom] bg-surface/80 dark:group-hover:from-fg/6 group-hover:to-transparent transition-[color,border-color,background-color,box-shadow] duration-300 group-hover:shadow-[0_10px_15px_rgb(from_var(--color-sunken)_r_g_b/100%)] motion-reduce:transition-none'>
          <div className='flex flex-wrap items-center gap-x-2.5 gap-y-1'>
            <h3
              className='text-xl/tight font-medium tracking-[-0.02em]'
              translate='no'
            >
              {project.name}
            </h3>
            {/* <span
              className='ms-auto shrink-0 rounded-full border border-line px-2.5 py-0.5 font-mono text-xs/normal text-soft data-[highlight=true]:border-accent data-[highlight=true]:text-accent'
              data-highlight={project.highlight}
              >
              {project.tag}
              </span> */}
          </div>
          <p className='text-base/[1.55] text-muted group-hover:text-soft'>
            {project.description}
          </p>
          <span
            className='mt-auto font-mono text-[13px]/normal'
            aria-hidden='true'
          >
            {url.host}
            {url.pathname} ↗
          </span>
        </div>
        {/* 8 empty divs needed for the 3D effect */}
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </a>
    </li>
  );
};
