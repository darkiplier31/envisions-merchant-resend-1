import { Users, Target, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 gradient-secondary">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary-foreground">
              About Envisions
            </h1>
            <p className="text-xl text-primary-foreground/90">
              Leading the future of industrial monitoring with innovative IoT solutions
              and cutting-edge technology.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="h-16 w-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">Our Mission</h3>
              <p className="text-muted-foreground">
                To empower industries with intelligent monitoring solutions that drive
                efficiency and sustainability.
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 bg-success rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-success-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">Our Team</h3>
              <p className="text-muted-foreground">
                Expert engineers and technicians dedicated to delivering world-class
                industrial monitoring systems.
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">Our Quality</h3>
              <p className="text-muted-foreground">
                Certified products built to the highest standards for reliability in
                demanding industrial environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground mb-6">
                Founded with a vision to revolutionize industrial monitoring, Envisions has grown
                to become a trusted partner for businesses seeking reliable, intelligent monitoring
                solutions. Our journey began with a simple question: How can we help industries
                operate more efficiently while reducing environmental impact?
              </p>
              <p className="text-muted-foreground mb-6">
                Today, our products are deployed across manufacturing facilities, agricultural
                operations, and power management systems worldwide. We combine cutting-edge IoT
                technology with robust industrial-grade hardware to deliver solutions that our
                clients can depend on.
              </p>
              <p className="text-muted-foreground">
                As we continue to grow, our commitment remains unchanged: to provide innovative
                monitoring solutions that help our clients achieve operational excellence and
                sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
