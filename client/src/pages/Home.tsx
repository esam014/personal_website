import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema } from "@shared/schema";
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  Terminal,
  Cpu,
  Database,
  Globe,
  Server,
  Code2,
  CheckCircle2
} from "lucide-react";

import { Navigation } from "@/components/Navigation";
import { SectionHeading } from "@/components/SectionHeading";
import { ExperienceCard } from "@/components/ExperienceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useContactForm } from "@/hooks/use-contact";

import profileImg from "@assets/ChatGPT_Image_Jan_21,_2026,_07_35_23_PM_1769042156436.png";
import gestureImg from "@assets/stock_images/hand_gesture_recogni_92e08757.jpg";
import webglImg from "@assets/stock_images/3d_architectural_ren_75ff586a.jpg";
import martialArtsImg from "@assets/stock_images/martial_arts_trainin_0df68e59.jpg";

export default function Home() {
  const contactMutation = useContactForm();
  
  const form = useForm({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: any) => {
    contactMutation.mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />

      {/* Hero Section */}
      <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 container mx-auto flex flex-col items-center text-center">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
        </div>
        
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto space-y-6"
        >
          <motion.div variants={fadeInUp}>
            <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide uppercase">
              Available for work
            </span>
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold font-heading tracking-tight text-foreground">
            Hi, I'm <span className="text-primary">Enoch Sam</span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            IT Professional & Software Developer with a strong foundation in CS, QA automation, and disciplined leadership.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button size="lg" className="rounded-full px-8 text-base h-12 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all" asChild>
              <ScrollLink to="contact" smooth={true} duration={500} offset={-100} className="cursor-pointer">
                Contact Me
              </ScrollLink>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 text-base h-12" asChild>
              <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <FileText className="w-4 h-4" /> View Resume
              </a>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 text-base h-12 border-primary/20 hover:border-primary/50" asChild>
              <a href="https://github.com/EnochSam" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Github className="w-4 h-4" /> College Projects
              </a>
            </Button>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-6 pt-8 text-muted-foreground">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors hover:scale-110 transform duration-200">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://linkedin.com/in/enoch-sam-6777bb227" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors hover:scale-110 transform duration-200">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:samenoch014@gmail.com" className="hover:text-primary transition-colors hover:scale-110 transform duration-200">
              <Mail className="w-6 h-6" />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <SectionHeading title="About Me" subtitle="York College Graduate" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-white shadow-xl border border-border/50 max-w-md mx-auto relative group">
                <img 
                  src={profileImg} 
                  alt="Enoch Sam" 
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-lg text-muted-foreground leading-relaxed"
            >
              <p>
                I am a Computer Science graduate from York College of Pennsylvania with a minor in Mathematics, motivated by a deep interest in problem-solving and building dependable, scalable systems. I have experience across software engineering, QA automation, and IT support, allowing me to adapt quickly to new technologies and environments.
              </p>
              <p>
                At 14, I set my sights on becoming a U.S. Navy fighter pilot and structured my life around that goal—graduating high school at 15, college at 18, and completing Navy Officer Candidate School by age 20. Although I was medically disqualified from aviation, the process instilled an exceptional level of discipline, perseverance, and comfort with steep learning curves.
              </p>
              <p>
                I now channel that same dedication and intensity into software development. I enjoy mastering new tools, collaborating with teams, and tackling complex problems with focus and accountability.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  "Problem Solver",
                  "Detail Oriented",
                  "Team Player",
                  "Quick Learner"
                ].map((trait) => (
                  <div key={trait} className="flex items-center gap-2 text-foreground font-medium">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>{trait}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Technical Skills" subtitle="Expertise" />
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <Code2 className="w-8 h-8 text-primary" />,
                title: "Programming",
                skills: ["Python", "Java", "C++", "C#", "JavaScript", "TypeScript", "HTML/CSS"]
              },
              {
                icon: <Terminal className="w-8 h-8 text-primary" />,
                title: "Tools & Platforms",
                skills: ["GitHub", "AWS", "Linux", "VirtualBox", "VS Code", "Visual Studio", "Eclipse"]
              },
              {
                icon: <Server className="w-8 h-8 text-primary" />,
                title: "Core Competencies",
                skills: ["Software Development", "QA Automation", "Manual Testing", "IT Support", "Agile/Scrum"]
              }
            ].map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-card border border-border/50 rounded-xl p-6 shadow-lg shadow-black/5 hover:border-primary/50 transition-colors group"
              >
                <div className="mb-4 p-3 bg-primary/5 rounded-lg w-fit group-hover:bg-primary/10 transition-colors">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold font-heading mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-md text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <SectionHeading title="Work Experience" subtitle="Career" />
          
          <div className="max-w-4xl mx-auto space-y-8">
            <ExperienceCard 
              role="Software Engineer"
              company="TEKSNextDoor (Startup)"
              location="Herndon, VA"
              period="Jan 2021 – Dec 2024"
              description={[
                "Developed and maintained a client-facing web application using modern frameworks.",
                "Provided ongoing technical support and critical system updates.",
                "Managed end-to-end testing and deployments across the application lifecycle."
              ]}
              badges={["Web Dev", "Support", "Deployment"]}
            />
            
            <ExperienceCard 
              role="QA Automation Tester Intern"
              company="The WebstaurantStore"
              location="Lancaster, PA"
              period="May 2023 – Aug 2023"
              description={[
                "Executed automated and manual tests for a high-traffic e-commerce platform.",
                "Documented defects and collaborated within a 12-person Agile QA team.",
                "Supported production systems serving a large customer base."
              ]}
              badges={["Automation", "Manual Testing", "Agile"]}
            />
            
            <ExperienceCard 
              role="IT Technician"
              company="Foot Locker"
              location="Camp Hill, PA"
              period="Sep 2024 – Aug 2025"
              description={[
                "Supported and monitored POS systems across multiple locations.",
                "Performed remote troubleshooting for critical software and hardware issues.",
                "Created standardized documentation to improve incident resolution efficiency."
              ]}
              badges={["IT Support", "POS Systems", "Troubleshooting"]}
            />
          </div>
        </div>
      </section>

      {/* Additional Experience and Leadership Section */}
      <section id="leadership" className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Additional Experience & Leadership" subtitle="Involvement" />
          
          <div className="max-w-4xl mx-auto space-y-8">
            <ExperienceCard 
              role="Officer Candidate"
              company="U.S. Navy Officer Candidate School"
              location="Newport, RI"
              period="Aug 2025 – Jan 2026"
              description={[
                "Completed intensive physical and mental training under high-pressure conditions.",
                "Maintained strict inspection and performance standards.",
                "Developed strong leadership and time management skills managing junior groups."
              ]}
              badges={["Leadership", "Operations", "Resilience"]}
            />

            <ExperienceCard 
              role="Staff Member"
              company="YCP Hacks"
              location="York, PA"
              period="Aug 2023 – Present"
              description={[
                "Organized an annual, student-led, 3-day hackathon competition for 150+ students.",
                "Communicated with teachers, students, and other schools to increase awareness of the event."
              ]}
              badges={["Event Planning", "Community", "Communication"]}
            />

            <ExperienceCard 
              role="Black Belt Instructor"
              company="Soaring Eagle Taekwondo"
              location="Manchester, PA"
              period="April 2018 – Present"
              description={[
                "Lead classes of up to 30 people of varying ages and backgrounds.",
                "Help organize public events such as belt tests, demonstrations, and seminars.",
                "Communicate with prospective students to provide information about the school and connect them with appropriate staff.",
                "Maintaining consistent training and discipline in martial arts while developing focus and perseverance."
              ]}
              badges={["Leadership", "Instruction", "Event Planning", "Communication"]}
            />

            <ExperienceCard 
              role="Junior Counselor in Training"
              company="Greenwood Hills Bible Camp"
              location="Fayetteville, PA"
              period="August 2021, August 2022"
              description={[
                "Led campers in PT, verse memorization, and games to provide a quality experience."
              ]}
              badges={["Mentorship", "Leadership", "Organization"]}
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Featured Projects" subtitle="Showcase" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <ProjectCard 
              title="Gesture Controller"
              description="A computer vision application that allows users to control system functions using hand gestures captured via webcam."
              tags={["Python", "OpenCV", "MediaPipe", "Computer Vision"]}
              repoUrl="https://github.com/EnochSam"
              imageUrl={gestureImg} 
            />
            <ProjectCard 
              title="WebGL House"
              description="An interactive 3D architectural visualization of a house, featuring dynamic lighting, textures, and camera controls."
              tags={["WebGL", "JavaScript", "3D Graphics", "GLSL"]}
              repoUrl="https://github.com/EnochSam"
              imageUrl={webglImg}
            />
            <ProjectCard 
              title="Martial Arts Trainer"
              description="A digital training assistant designed to help martial artists track progress, refine techniques, and manage training schedules."
              tags={["Java", "Android", "SQLite", "UI/UX"]}
              repoUrl="https://github.com"
              imageUrl={martialArtsImg}
            />
          </div>
          
          <div className="text-center mt-12 flex flex-wrap justify-center gap-4">
            <Button variant="outline" size="lg" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="gap-2">
                <Github className="w-5 h-5" /> View More on GitHub
              </a>
            </Button>
            <Button variant="outline" size="lg" className="border-primary/20 hover:border-primary/50" asChild>
              <a href="https://github.com/EnochSam" target="_blank" rel="noopener noreferrer" className="gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" /> College Projects GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <SectionHeading title="Get In Touch" subtitle="Contact" />
          
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-8">
              <h3 className="text-2xl font-bold font-heading">Let's Connect</h3>
              <p className="text-muted-foreground text-lg">
                I'm currently looking for new opportunities in Software Engineering, QA Automation, or IT Operations. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-background rounded-full shadow-sm">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a href="mailto:samenoch014@gmail.com" className="font-medium hover:text-primary transition-colors">
                      samenoch014@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-background rounded-full shadow-sm">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">York, PA</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-background rounded-full shadow-sm">
                    <Linkedin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">LinkedIn</p>
                    <a 
                      href="https://linkedin.com/in/enoch-sam-6777bb227" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="font-medium hover:text-primary transition-colors"
                    >
                      enoch-sam-6777bb227
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-background rounded-2xl p-8 shadow-lg border border-border/50">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" className="bg-secondary/20" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="your.email@example.com" type="email" className="bg-secondary/20" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="How can I help you?" 
                            className="min-h-[150px] bg-secondary/20 resize-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full" 
                    size="lg"
                    disabled={contactMutation.isPending}
                  >
                    {contactMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4 flex flex-col items-center gap-6">
          <div className="flex items-center gap-2 font-heading font-bold text-xl">
            <Code2 className="w-6 h-6 text-primary" />
            Enoch Sam
          </div>
          
          <div className="flex gap-6 text-muted-foreground">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com/in/enoch-sam-6777bb227" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:samenoch014@gmail.com" className="hover:text-primary transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
          
          <p className="text-sm text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Enoch Sam. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
