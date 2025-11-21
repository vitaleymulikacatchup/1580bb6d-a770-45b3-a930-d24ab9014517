"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import TextAbout from '@/components/sections/about/TextAbout';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { GraduationCap, Star, TrendingUp, Users, MessageCircle, Building2, HelpCircle, Rocket } from 'lucide-react';

export default function HomePage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="large"
      sizing="medium"
      background="none"
      cardStyle="glass-depth"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Chebulpek"
          button={{
            text: "Enroll Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero" className="mx-auto px-4 md:px-6">
        <FeatureCardNine
          title="Master Modern Technology"
          description="Transform your career with hands-on IT education at Chebulpek School"
          tag="Leading IT Education"
          tagIcon={GraduationCap}
          textboxLayout="default"
          showStepNumbers={false}
          features={[
            {
              id: 1,
              title: "Interactive Learning Platform",
              description: "Experience cutting-edge educational technology with our comprehensive learning management system designed for modern IT education.",
              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728377883-2qje66st.jpg",
                imageAlt: "Interactive learning platform interface"
              },
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728379125-aid74fmc.jpg",
                imageAlt: "Mobile learning application"
              }
            }
          ]}
        />
      </div>

      <div id="about" data-section="about" className="mx-auto px-4 md:px-6">
        <TextAbout
          title="We empower the next generation of IT professionals through innovative education, hands-on experience, and industry-relevant curriculum designed for success in today's digital world."
          buttons={[
            {
              text: "Learn More",
              href: "about"
            },
            {
              text: "Contact Us",
              href: "contact"
            }
          ]}
        />
      </div>

      <div id="features" data-section="features" className="mx-auto px-4 md:px-6">
        <FeatureCardNine
          title="Why Choose Chebulpek"
          description="Discover what makes our IT education program exceptional"
          tag="Our Advantages"
          tagIcon={Star}
          textboxLayout="default"
          showStepNumbers={true}
          features={[
            {
              id: 1,
              title: "Expert Instructors",
              description: "Learn from industry professionals with years of real-world experience in software development, cybersecurity, and IT management.",
              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728382881-wln2wo23.jpg",
                imageAlt: "Expert instructor teaching coding"
              },
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728383917-js7k0uit.jpg",
                imageAlt: "Professional development guidance"
              }
            },
            {
              id: 2,
              title: "Hands-on Projects",
              description: "Build real applications and work on industry projects that prepare you for your future career in technology.",
              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728385186-x11ay6ak.jpg",
                imageAlt: "Students working on coding projects"
              },
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728386138-ilon9usz.jpg",
                imageAlt: "Project development interface"
              }
            },
            {
              id: 3,
              title: "Career Support",
              description: "Receive comprehensive career guidance, interview preparation, and job placement assistance to launch your IT career successfully.",
              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728387252-s3sehqtg.jpg",
                imageAlt: "Career counseling session"
              },
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728388595-mrtnc3rz.jpg",
                imageAlt: "Job placement support interface"
              }
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics" className="mx-auto px-4 md:px-6">
        <MetricCardTwo
          title="Our Success in Numbers"
          description="See the impact of quality IT education at Chebulpek"
          tag="Achievements"
          tagIcon={TrendingUp}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          metrics={[
            {
              id: "1",
              value: "95%",
              description: "Job Placement Rate"
            },
            {
              id: "2",
              value: "1,200+",
              description: "Successful Graduates"
            },
            {
              id: "3",
              value: "50+",
              description: "Industry Partners"
            },
            {
              id: "4",
              value: "8+",
              description: "Years of Excellence"
            }
          ]}
        />
      </div>

      <div id="team" data-section="team" className="mx-auto px-4 md:px-6">
        <TeamCardTwo
          title="Meet Our Instructors"
          description="Learn from industry experts who are passionate about education"
          tag="Expert Faculty"
          tagIcon={Users}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          members={[
            {
              id: "1",
              name: "Alex Rodriguez",
              role: "Senior Software Engineer",
              description: "Former lead developer at major tech companies with 12+ years of experience in full-stack development and mentoring.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728391937-4aa1jfgk.jpg",
              imageAlt: "Alex Rodriguez - Senior Software Engineer",
              socialLinks: [
                {
                  icon: "Linkedin",
                  url: "https://linkedin.com/in/alexrodriguez"
                },
                {
                  icon: "Github",
                  url: "https://github.com/alexrodriguez"
                }
              ]
            },
            {
              id: "2",
              name: "Sarah Chen",
              role: "Cybersecurity Specialist",
              description: "Information security expert with extensive experience in enterprise security solutions and ethical hacking methodologies.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728393004-lpj9msg7.jpg",
              imageAlt: "Sarah Chen - Cybersecurity Specialist",
              socialLinks: [
                {
                  icon: "Linkedin",
                  url: "https://linkedin.com/in/sarahchen"
                },
                {
                  icon: "Globe",
                  url: "https://sarahchen.dev"
                }
              ]
            },
            {
              id: "3",
              name: "Michael Thompson",
              role: "Data Science Director",
              description: "Leading data scientist with expertise in machine learning, AI implementation, and business intelligence solutions.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728394080-jn1sbriw.jpg",
              imageAlt: "Michael Thompson - Data Science Director",
              socialLinks: [
                {
                  icon: "Linkedin",
                  url: "https://linkedin.com/in/michaelthompson"
                },
                {
                  icon: "Twitter",
                  url: "https://twitter.com/michaelthompson"
                }
              ]
            },
            {
              id: "4",
              name: "Emily Foster",
              role: "Cloud Architecture Lead",
              description: "AWS and Azure certified professional specializing in cloud infrastructure, DevOps practices, and scalable system design.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728395511-23guxsay.jpg",
              imageAlt: "Emily Foster - Cloud Architecture Lead",
              socialLinks: [
                {
                  icon: "Linkedin",
                  url: "https://linkedin.com/in/emilyfoster"
                },
                {
                  icon: "Github",
                  url: "https://github.com/emilyfoster"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials" className="mx-auto px-4 md:px-6">
        <TestimonialCardOne
          title="What Our Students Say"
          description="Real success stories from our graduates"
          tag="Student Success"
          tagIcon={MessageCircle}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "David Kim",
              role: "Software Developer",
              company: "TechCorp Solutions",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728396662-m4fy7a3c.jpg",
              imageAlt: "David Kim testimonial"
            },
            {
              id: "2",
              name: "Maria Gonzalez",
              role: "Cybersecurity Analyst",
              company: "SecureIT Inc",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728397535-pl03op0a.jpg",
              imageAlt: "Maria Gonzalez testimonial"
            },
            {
              id: "3",
              name: "James Wilson",
              role: "Data Engineer",
              company: "DataFlow Systems",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728398413-in42pwsv.jpg",
              imageAlt: "James Wilson testimonial"
            },
            {
              id: "4",
              name: "Lisa Zhang",
              role: "DevOps Engineer",
              company: "CloudTech Innovations",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728399467-g8ewi7wj.jpg",
              imageAlt: "Lisa Zhang testimonial"
            },
            {
              id: "5",
              name: "Robert Brown",
              role: "Full Stack Developer",
              company: "WebSolutions Pro",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728400628-q5r6nfso.jpg",
              imageAlt: "Robert Brown testimonial"
            },
            {
              id: "6",
              name: "Ana Martinez",
              role: "UX/UI Designer",
              company: "DesignHub Studios",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728401549-curpyhw4.jpg",
              imageAlt: "Ana Martinez testimonial"
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof" className="mx-auto px-4 md:px-6">
        <SocialProofOne
          title="Trusted by Industry Leaders"
          description="Our graduates work at top technology companies worldwide"
          tag="Industry Partners"
          tagIcon={Building2}
          textboxLayout="default"
          speed={35}
          showCard={true}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728402691-r6clpgkx.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728403749-08z68rze.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728404705-smdur1ts.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728405640-4mjw1d22.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728406825-e7ggq0zp.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728407686-5qrawrbn.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763728408589-x7snut0d.jpg"
          ]}
        />
      </div>

      <div id="faq" data-section="faq" className="mx-auto px-4 md:px-6">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Get answers to common questions about our programs"
          tag="FAQ"
          tagIcon={HelpCircle}
          textboxLayout="default"
          animationType="smooth"
          showCard={true}
          faqs={[
            {
              id: "1",
              title: "What programs does Chebulpek offer?",
              content: "We offer comprehensive programs in software development, cybersecurity, data science, cloud computing, and digital marketing. Each program is designed to provide hands-on experience and industry-relevant skills."
            },
            {
              id: "2",
              title: "How long are the programs?",
              content: "Our programs range from 6 months for intensive bootcamps to 18 months for comprehensive diploma programs. We also offer flexible part-time options for working professionals."
            },
            {
              id: "3",
              title: "Do you provide job placement assistance?",
              content: "Yes, we offer comprehensive career support including resume building, interview preparation, portfolio development, and direct connections with our industry partner companies."
            },
            {
              id: "4",
              title: "What are the admission requirements?",
              content: "Basic computer literacy and high school diploma or equivalent are required. No prior programming experience is necessary as we start from fundamentals and build up to advanced concepts."
            },
            {
              id: "5",
              title: "Are there financing options available?",
              content: "Yes, we offer various payment plans, scholarships for qualified students, and partnerships with financing companies to make our programs accessible to everyone."
            },
            {
              id: "6",
              title: "What makes Chebulpek different from other schools?",
              content: "Our focus on practical, project-based learning, industry-experienced instructors, small class sizes, and strong industry partnerships set us apart. We prioritize real-world skills over theoretical knowledge."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact" className="mx-auto px-4 md:px-6">
        <ContactCenter
          tag="Get Started"
          tagIcon={Rocket}
          title="Ready to Transform Your Career?"
          description="Join thousands of successful graduates who have launched their IT careers with Chebulpek. Get more information about our programs and enrollment process."
          inputPlaceholder="Enter your email address"
          buttonText="Get Info"
          termsText="By submitting, you agree to receive information about our programs and services. You can unsubscribe at any time."
        />
      </div>

      <div id="footer" data-section="footer" className="mx-auto px-4 md:px-6">
        <FooterSocial
          brandName="Chebulpek"
          copyrightText="© 2025 Chebulpek IT School. All rights reserved."
          columns={[
            {
              title: "Programs",
              items: [
                {
                  label: "Software Development",
                  href: "programs"
                },
                {
                  label: "Cybersecurity",
                  href: "programs"
                },
                {
                  label: "Data Science",
                  href: "programs"
                },
                {
                  label: "Cloud Computing",
                  href: "programs"
                }
              ]
            },
            {
              title: "About",
              items: [
                {
                  label: "Our Story",
                  href: "about"
                },
                {
                  label: "Instructors",
                  href: "team"
                },
                {
                  label: "Success Stories",
                  href: "testimonials"
                },
                {
                  label: "Career Services",
                  href: "careers"
                }
              ]
            },
            {
              title: "Admissions",
              items: [
                {
                  label: "How to Apply",
                  href: "apply"
                },
                {
                  label: "Financing",
                  href: "financing"
                },
                {
                  label: "Scholarships",
                  href: "scholarships"
                },
                {
                  label: "Requirements",
                  href: "requirements"
                }
              ]
            },
            {
              title: "Resources",
              items: [
                {
                  label: "Student Portal",
                  href: "https://portal.chebulpek.edu"
                },
                {
                  label: "Course Materials",
                  href: "resources"
                },
                {
                  label: "Tech Blog",
                  href: "blog"
                },
                {
                  label: "Events",
                  href: "events"
                }
              ]
            }
          ]}
          socialLinks={[
            {
              icon: "Facebook",
              href: "https://facebook.com/chebulpek",
              ariaLabel: "Facebook"
            },
            {
              icon: "Twitter",
              href: "https://twitter.com/chebulpek",
              ariaLabel: "Twitter"
            },
            {
              icon: "Instagram",
              href: "https://instagram.com/chebulpek",
              ariaLabel: "Instagram"
            },
            {
              icon: "Linkedin",
              href: "https://linkedin.com/company/chebulpek",
              ariaLabel: "LinkedIn"
            },
            {
              icon: "Youtube",
              href: "https://youtube.com/chebulpek",
              ariaLabel: "YouTube"
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}