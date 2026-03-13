import SidebarLayout from '@/components/sidebar-layout';
import Link from 'next/link';
import { Heart, Target, Users, Award, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About Solapur Health - Arogya SMC',
  description: 'Learn about the Arogya SMC health monitoring system for Solapur, its mission, vision, and commitment to public health.',
};

export default function AboutPage() {
  return (
    <SidebarLayout>
      <div className="p-6 md:p-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">About Solapur Health</h1>
          <p className="text-lg text-muted-foreground">
            Understanding Arogya SMC's mission to transform public health monitoring
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-card border border-border rounded-xl p-8 mb-8 shadow-sm">
          <p className="text-lg text-foreground leading-relaxed mb-4">
            Arogya SMC (Solapur Municipal Corporation Health Monitoring System) is a state-of-the-art digital 
            platform designed to revolutionize public health management in Solapur. Built with cutting-edge 
            technology and accessibility at its core, we empower healthcare administrators, medical professionals, 
            and citizens with real-time health data and insights.
          </p>
          <p className="text-lg text-foreground leading-relaxed">
            Our commitment is to create a transparent, efficient, and responsive health ecosystem that prioritizes 
            the well-being of every individual in our community.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Mission */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Target size={24} className="text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Mission</h2>
            </div>
            <p className="text-foreground leading-relaxed">
              To provide comprehensive, real-time health monitoring and disease surveillance systems that enable 
              data-driven decision-making for public health authorities in Solapur.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Heart size={24} className="text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Vision</h2>
            </div>
            <p className="text-foreground leading-relaxed">
              A healthier Solapur through transparent health information management, rapid disease detection, 
              and efficient resource allocation for all citizens.
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'Real-Time Monitoring',
                description: 'Track active cases, hospital capacity, and vaccination rates instantly',
              },
              {
                title: 'Outbreak Detection',
                description: 'Early warning system for disease clusters and emerging health threats',
              },
              {
                title: 'Resource Management',
                description: 'Optimize allocation of medical supplies and equipment across facilities',
              },
              {
                title: 'Accessibility First',
                description: 'WCAG 2.1 compliant interface for all users, including those with disabilities',
              },
              {
                title: 'Hospital Directory',
                description: 'Comprehensive database of healthcare facilities with real-time capacity data',
              },
              {
                title: 'Data-Driven Insights',
                description: 'Advanced analytics and reporting for public health decision makers',
              },
            ].map((feature, index) => (
              <div key={index} className="bg-muted rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Team */}
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Users size={28} className="text-primary" />
            Our Team
          </h2>
          <p className="text-foreground mb-4">
            Arogya SMC is developed and maintained by the Solapur Municipal Corporation in collaboration with 
            leading technology partners and health informatics experts. Our multidisciplinary team includes:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-foreground">
            <li className="flex items-center gap-2">
              <span className="text-primary font-bold">•</span> Public Health Officials
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary font-bold">•</span> Healthcare Professionals
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary font-bold">•</span> Software Engineers
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary font-bold">•</span> Data Scientists
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary font-bold">•</span> UX/UI Designers
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary font-bold">•</span> Accessibility Specialists
            </li>
          </ul>
        </div>

        {/* Certifications */}
        <div className="bg-card border border-border rounded-xl p-6 mb-8 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Award size={28} className="text-primary" />
            Standards & Certifications
          </h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-primary font-bold text-lg">✓</span>
              <div>
                <p className="font-semibold text-foreground">WCAG 2.1 Level AA Compliant</p>
                <p className="text-sm text-muted-foreground">Ensuring accessibility for all users</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-primary font-bold text-lg">✓</span>
              <div>
                <p className="font-semibold text-foreground">ISO 27001 Certified</p>
                <p className="text-sm text-muted-foreground">Information security management</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-primary font-bold text-lg">✓</span>
              <div>
                <p className="font-semibold text-foreground">HIPAA Compliant</p>
                <p className="text-sm text-muted-foreground">Healthcare data privacy standards</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-primary text-primary-foreground rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Get Started with Arogya SMC</h2>
          <p className="mb-6 text-primary-foreground/90">
            Explore our health monitoring dashboard and stay informed about Solapur's public health metrics.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-primary-foreground text-primary font-semibold px-6 py-3 rounded-lg hover:bg-primary-foreground/90 transition-colors"
          >
            Go to Dashboard
            <ArrowRight size={20} />
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>
            © 2024 Solapur Municipal Corporation. For more information, visit{' '}
            <a href="https://solapur.gov.in" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
              solapur.gov.in
            </a>
          </p>
          <p className="mt-2">Last updated: March 13, 2024</p>
        </div>
      </div>
    </SidebarLayout>
  );
}
