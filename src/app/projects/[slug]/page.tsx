import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getJSONData } from "@/lib/serverUtils";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeftIcon,
  ChevronRightIcon,
  GitHubLogoIcon,
  GlobeIcon,
} from "@radix-ui/react-icons";

const sectionClass = "container max-w-5xl mx-auto py-8 md:py-12";
const h2Class = "font-bold text-2xl md:text-4xl mb-8";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  const data = await getJSONData();
  return data.projects
    .filter((p) => p.slug && p.detail)
    .map((p) => ({ slug: p.slug as string }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getJSONData();
  const project = data.projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: `${project.title} | Grisselle Lucio`,
    description: project.detail?.tagline ?? project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const data = await getJSONData();
  const project = data.projects.find((p) => p.slug === params.slug);
  const detail = project?.detail;

  if (!project || !detail) notFound();

  return (
    <main>
      {/* Header */}
      <section className={`${sectionClass} pt-4`}>
        <Link
          href="/#projects"
          className="inline-flex items-center text-sm text-gray-500 hover:text-primary dark:text-gray-400 mb-8"
        >
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          Volver a proyectos
        </Link>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-gray-500 dark:text-gray-400">
          {detail.tagline}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          {project.period} · {detail.status}
        </p>
        {(project.live_url || project.code_repo_url) && (
          <div className="mt-6 flex space-x-3">
            {project.live_url && (
              <Link href={project.live_url} target="_blank" prefetch={false}>
                <Button size="sm">
                  <GlobeIcon className="h-3 w-3 mr-2" />
                  Ver demo
                </Button>
              </Link>
            )}
            {project.code_repo_url && (
              <Link href={project.code_repo_url} target="_blank" prefetch={false}>
                <Button size="sm" variant="outline">
                  <GitHubLogoIcon className="h-3 w-3 mr-2" />
                  Repositorio
                </Button>
              </Link>
            )}
          </div>
        )}
      </section>

      {/* Stats */}
      {detail.stats && detail.stats.length > 0 && (
        <section className={sectionClass}>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {detail.stats.map((s) => (
              <Card key={s.label} className="p-6 text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">
                  {s.value}
                </div>
                <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {s.label}
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Overview */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Resumen</h2>
        <p className="max-w-3xl text-gray-500 dark:text-gray-400 lg:text-lg">
          {detail.overview}
        </p>
        {detail.problems && detail.problems.length > 0 && (
          <>
            <h3 className="text-xl font-semibold mt-10 mb-4">
              {detail.problemsTitle ?? "Qué resuelve"}
            </h3>
            <ul className="max-w-3xl list-disc pl-5 space-y-2 text-gray-500 dark:text-gray-400">
              {detail.problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </>
        )}
      </section>

      {/* Gallery */}
      {detail.gallery && detail.gallery.length > 0 && (
        <section className={sectionClass}>
          <h2 className={h2Class}>Capturas</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {detail.gallery.map((img) => (
              <figure key={img.src}>
                <a href={img.src} target="_blank" rel="noreferrer">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="w-full h-auto rounded-lg border shadow-sm"
                  />
                </a>
                <figcaption className="mt-2 text-sm">
                  <span className="font-medium">{img.alt}.</span>{" "}
                  <span className="text-gray-500 dark:text-gray-400">
                    {img.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* My role */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Mi participación</h2>
        <Card className="border-primary/40">
          <CardContent className="pt-6">
            <p className="text-gray-500 dark:text-gray-400 lg:text-lg">
              {detail.myRole}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Flow */}
      {detail.flow && detail.flow.length > 0 && (
        <section className={sectionClass}>
          <h2 className={h2Class}>{detail.flowTitle ?? "Flujo"}</h2>
          <div className="flex flex-wrap items-center gap-2">
            {detail.flow.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <Badge
                  variant={i === detail.flow!.length - 1 ? "default" : "secondary"}
                  className="text-sm px-3 py-1"
                >
                  {step}
                </Badge>
                {i < detail.flow!.length - 1 && (
                  <ChevronRightIcon className="h-4 w-4 text-gray-400" />
                )}
              </div>
            ))}
          </div>
          {detail.flowCaption && (
            <p className="mt-4 max-w-3xl text-sm text-gray-500 dark:text-gray-400">
              {detail.flowCaption}
            </p>
          )}
        </section>
      )}

      {/* Modules */}
      {detail.modules && detail.modules.length > 0 && (
        <section className={sectionClass}>
          <h2 className={h2Class}>{detail.modulesTitle ?? "Módulos"}</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {detail.modules.map((m) => (
              <Card key={m.name}>
                <CardHeader>
                  <CardTitle className="text-lg">{m.name}</CardTitle>
                  <CardDescription>{m.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Roles */}
      {detail.roles && detail.roles.length > 0 && (
        <section className={sectionClass}>
          <h2 className={h2Class}>{detail.rolesTitle ?? "Roles"}</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {detail.roles.map((r) => (
              <Card key={r.name}>
                <CardHeader>
                  <CardTitle className="text-lg">{r.name}</CardTitle>
                  <CardDescription>{r.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Architecture */}
      {detail.architecture && (
        <section className={sectionClass}>
          <h2 className={h2Class}>
            {detail.architectureTitle ?? "Arquitectura y tecnologías"}
          </h2>
          <p className="max-w-3xl text-gray-500 dark:text-gray-400 mb-8">
            {detail.architecture.summary}
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {detail.architecture.stack.map((s) => (
              <Card key={s.layer}>
                <CardHeader>
                  <CardTitle className="text-lg">{s.layer}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Decisions */}
      {detail.decisions && detail.decisions.length > 0 && (
        <section className={sectionClass}>
          <h2 className={h2Class}>
            {detail.decisionsTitle ?? "Decisiones técnicas"}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {detail.decisions.map((d) => (
              <Card key={d.title}>
                <CardHeader>
                  <CardTitle className="text-lg">{d.title}</CardTitle>
                  <CardDescription>{d.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Deliverable */}
      {detail.deliverable && (
        <section className={sectionClass}>
          <h2 className={h2Class}>{detail.deliverableTitle ?? "Entrega"}</h2>
          <p className="max-w-3xl text-gray-500 dark:text-gray-400 lg:text-lg">
            {detail.deliverable}
          </p>
        </section>
      )}
    </main>
  );
}
