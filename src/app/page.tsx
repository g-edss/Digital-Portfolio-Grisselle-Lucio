import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getJSONData } from "@/lib/serverUtils";
import Link from "next/link";
import {
  EnvelopeClosedIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
  GlobeIcon,
  MobileIcon,
} from "@radix-ui/react-icons";
import Image from "next/image";

const sectionClass = "container max-w-5xl mx-auto py-12 md:py-16 lg:py-20";
const timelineClass =
  "relative pl-6 after:absolute after:inset-y-0 after:left-0 after:w-px after:bg-gray-500/20 dark:after:bg-gray-400/20 grid gap-10";
const dotClass =
  "aspect-square w-3 bg-gray-900 rounded-full absolute left-0 translate-x-[-29.5px] z-10 top-2 dark:bg-gray-50";

export default async function Home() {
  const data = await getJSONData();
  const { sections } = data.visual.home;

  return (
    <main>
      {/* Banner */}
      {sections.banner && (
        <section id="home" className={sectionClass}>
          <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
            <div className="w-1/2 mx-auto lg:w-1/3">
              <Image
                src="/assets/profile.jpeg"
                width={280}
                height={280}
                alt={data.personalInfo.name}
                priority
                className="mx-auto aspect-square overflow-hidden object-cover object-center rounded-full"
              />
            </div>
            <div className="w-full lg:w-2/3 space-y-4">
              <div className="space-y-2">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
                  {data.personalInfo.name}
                </h1>
                <p className="text-lg md:text-xl font-medium">
                  {data.personalInfo.title}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  📍 {data.personalInfo.location}
                </p>
              </div>
              <p className="max-w-[600px] lg:text-lg text-gray-500 dark:text-gray-400">
                {data.personalInfo.bio}
              </p>
              <div className="space-x-4">
                <Link
                  href={data.contactInfo.github}
                  target="_blank"
                  aria-label="GitHub"
                  prefetch={false}
                >
                  <Button variant="secondary" size="icon">
                    <GitHubLogoIcon className="h-4 w-4" />
                  </Button>
                </Link>
                <Link
                  href={data.contactInfo.linkedin}
                  target="_blank"
                  aria-label="LinkedIn"
                  prefetch={false}
                >
                  <Button variant="secondary" size="icon">
                    <LinkedInLogoIcon className="h-4 w-4" />
                  </Button>
                </Link>
                <Link
                  href={`mailto:${data.contactInfo.email}`}
                  aria-label="Correo"
                >
                  <Button variant="secondary" size="icon">
                    <EnvelopeClosedIcon className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Skills */}
      {sections.skills && (
        <section id="skills" className={sectionClass}>
          <h2 className="font-bold text-3xl md:text-5xl mb-12">
            Habilidades Técnicas
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {data.skills.map((group) => (
              <Card key={group.category}>
                <CardHeader>
                  <CardTitle className="text-lg">{group.category}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold mb-4">Habilidades blandas</h3>
              <div className="flex flex-wrap gap-2">
                {data.softSkills.map((s) => (
                  <Badge key={s} variant="outline">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Idiomas</h3>
              <ul className="space-y-1 text-sm">
                {data.languages.map((l) => (
                  <li key={l.name}>
                    <span className="font-medium">{l.name}</span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {" "}
                      — {l.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {sections.experience && (
        <section id="experience" className={sectionClass}>
          <h2 className="font-bold text-3xl md:text-5xl mb-12">
            Prácticas Profesionales
          </h2>
          <div className={timelineClass}>
            {data.workExperience.map((exp) => (
              <div key={exp.id} className="grid gap-1 relative">
                <div className={dotClass} />
                <h4 className="text-xl font-medium">
                  {exp.role} @
                  <Link
                    href={exp.companyWebsite}
                    target="_blank"
                    className="ml-2 text-primary"
                  >
                    {exp.company}
                  </Link>
                </h4>
                <div className="text-gray-500 dark:text-gray-400">
                  {exp.startDate} - {exp.endDate}
                </div>
                <ul className="mt-2 text-gray-500 text-sm list-disc pl-4">
                  {exp.keyResponsibilities.map((resp) => (
                    <li key={resp}>{resp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {sections.project && (
        <section id="projects" className={sectionClass}>
          <h2 className="font-bold text-3xl md:text-5xl mb-12">Proyectos</h2>
          <div className="grid grid-cols-1 gap-4 lg:gap-6">
            {data.projects.map((project) => (
              <Card key={project.id}>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {project.period}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{project.description}</CardDescription>
                </CardContent>
                {(project.detail || project.live_url || project.code_repo_url) && (
                  <CardFooter>
                    <div className="flex space-x-3">
                      {project.detail && project.slug && (
                        <Link href={`/projects/${project.slug}`}>
                          <Button size="sm">Ver detalle</Button>
                        </Link>
                      )}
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
                  </CardFooter>
                )}
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {sections.education && (
        <section id="education" className={sectionClass}>
          <h2 className="font-bold text-3xl md:text-5xl mb-12">Educación</h2>
          <div className={timelineClass}>
            {data.education.map((ed) => (
              <div key={ed.id} className="grid gap-1 relative">
                <div className={dotClass} />
                <h4 className="text-xl font-medium">{ed.degree}</h4>
                <h5 className="font-medium">{ed.institution}</h5>
                <div className="text-gray-500 dark:text-gray-400">
                  {ed.startDate} - {ed.endDate}
                </div>
                <p className="mt-2 text-sm text-gray-500">{ed.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact */}
      {sections.contact && (
        <section id="contact" className={sectionClass}>
          <h2 className="font-bold text-3xl md:text-5xl mb-8">Contacto</h2>
          <div className="flex flex-wrap gap-3">
            <Link href={`mailto:${data.contactInfo.email}`}>
              <Button>
                <EnvelopeClosedIcon className="h-4 w-4 mr-2" />
                {data.contactInfo.email}
              </Button>
            </Link>
            <Link href={`tel:${data.contactInfo.phone.replace(/\s/g, "")}`}>
              <Button variant="outline">
                <MobileIcon className="h-4 w-4 mr-2" />
                {data.contactInfo.phone}
              </Button>
            </Link>
            <Link href={data.contactInfo.linkedin} target="_blank" prefetch={false}>
              <Button variant="outline">
                <LinkedInLogoIcon className="h-4 w-4 mr-2" />
                LinkedIn
              </Button>
            </Link>
            <Link href={data.contactInfo.github} target="_blank" prefetch={false}>
              <Button variant="outline">
                <GitHubLogoIcon className="h-4 w-4 mr-2" />
                GitHub
              </Button>
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
