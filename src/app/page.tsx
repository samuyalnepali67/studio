import Image from 'next/image';
import { Github, ExternalLink, Code, Database, Server, PenTool } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { AiWriter } from '@/components/ai-writer';
import { ContactForm } from '@/components/contact-form';
import { SkillProgress } from '@/components/skill-progress';

const projects = [
  {
    title: 'Project Alpha',
    description: 'A web application for managing tasks and projects, built with React and Node.js. Features a clean, intuitive interface and real-time collaboration.',
    image: 'https://picsum.photos/600/400?random=1',
    liveUrl: '#',
    githubUrl: '#',
    aiHint: 'web application'
  },
  {
    title: 'Project Beta',
    description: 'An e-commerce platform with a custom CMS, payment gateway integration, and advanced filtering. Powered by Next.js and a GraphQL API.',
    image: 'https://picsum.photos/600/400?random=2',
    liveUrl: '#',
    githubUrl: '#',
    aiHint: 'e-commerce platform'
  },
  {
    title: 'Project Gamma',
    description: 'A mobile-first social media app concept focusing on photo sharing and community building, designed with Figma and developed in React Native.',
    image: 'https://picsum.photos/600/400?random=3',
    liveUrl: '#',
    githubUrl: '#',
    aiHint: 'mobile app'
  },
];

const skills = [
  { name: 'React & Next.js', level: 95, icon: <Code className="w-6 h-6" /> },
  { name: 'Node.js & Express', level: 90, icon: <Server className="w-6 h-6" /> },
  { name: 'Databases (SQL & NoSQL)', level: 85, icon: <Database className="w-6 h-6" /> },
  { name: 'UI/UX Design (Figma)', level: 80, icon: <PenTool className="w-6 h-6" /> },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <a href="/" className="mr-6 flex items-center space-x-2">
            <PenTool className="h-6 w-6 text-primary" />
            <span className="font-bold inline-block font-headline">Aurelian</span>
          </a>
        </div>
        <nav className="flex items-center space-x-6 text-sm font-medium ml-auto">
          <a href="#skills" className="transition-colors hover:text-primary">Skills</a>
          <a href="#projects" className="transition-colors hover:text-primary">Projects</a>
          <a href="#contact" className="transition-colors hover:text-primary">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                Hi, I'm Aurelian
              </h1>
              <p className="text-xl text-muted-foreground">
                A Creative Developer & Designer
              </p>
              <p className="max-w-[600px] text-foreground/80 md:text-xl">
                I'm passionate about building beautiful, functional, and user-centered digital experiences. I turn ideas into elegant and robust solutions. This is my story, told through code and design.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg"><a href="#projects">View My Work</a></Button>
              <Button asChild size="lg" variant="secondary"><a href="#contact">Get in Touch</a></Button>
            </div>
             <div className="pt-4">
              <AiWriter />
            </div>
          </div>
          <Image
            src="https://picsum.photos/1000/1000"
            width="1000"
            height="1000"
            alt="Aurelian"
            data-ai-hint="person portrait"
            className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">My Technical Skills</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A snapshot of the technologies I use to bring ideas to life.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4 mt-12">
          {skills.map((skill) => (
            <div key={skill.name} className="grid gap-4 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-3">
                <div className="text-primary">{skill.icon}</div>
                <h3 className="text-lg font-bold">{skill.name}</h3>
              </div>
              <SkillProgress value={skill.level} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Featured Projects</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Here are some of the projects I'm proud to have worked on.
            </p>
          </div>
        </div>
        <div className="mx-auto grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {projects.map((project) => (
            <Card key={project.title} className="flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
               <div className="overflow-hidden">
                 <Image
                  src={project.image}
                  width={600}
                  height={400}
                  alt={project.title}
                  data-ai-hint={project.aiHint}
                  className="w-full h-auto object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{project.description}</CardDescription>
              </CardContent>
              <CardFooter className="mt-auto pt-0">
                <Button asChild variant="secondary" className="mr-2">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
                <Button asChild>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Site
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/30">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">Get in Touch</h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </div>
        <div className="mx-auto w-full max-w-lg">
          <Card>
            <CardContent className="p-6">
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-6 flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Aurelian. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="#" aria-label="Github" className="text-muted-foreground hover:text-primary transition-colors"><Github className="h-5 w-5" /></a>
          <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors"><svg role="img" viewBox="0 0 24 24" className="h-5 w-5 fill-current" xmlns="http://www.w3.org/2000/svg"><title>LinkedIn</title><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
        </div>
      </div>
    </footer>
  );
}
