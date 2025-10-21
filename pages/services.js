import Layout from '../components/Layout';
import Link from 'next/link';

export default function Services() {
  const services = [
    {
      title: 'Educational Assessment',
      description: 'Comprehensive evaluation of cognitive abilities, academic achievement, and learning profiles.',
      details: [
        'Cognitive and intellectual assessment',
        'Academic achievement testing',
        'Learning disability evaluation',
        'Gifted and talented assessment',
        'Psychoeducational reports',
      ],
    },
    {
      title: 'Counseling Services',
      description: 'Individual and group counseling to support emotional well-being and personal development.',
      details: [
        'Individual counseling for children and adolescents',
        'Group counseling and social skills training',
        'Anxiety and stress management',
        'Self-esteem and confidence building',
        'Transition support',
      ],
    },
    {
      title: 'Learning Support',
      description: 'Targeted interventions and strategies to enhance learning and academic success.',
      details: [
        'Study skills and organization strategies',
        'Reading and literacy interventions',
        'Math support and intervention',
        'Executive function coaching',
        'Learning strategy development',
      ],
    },
    {
      title: 'Behavioral Consultation',
      description: 'Expert guidance for managing challenging behaviors and promoting positive development.',
      details: [
        'Functional behavioral assessment',
        'Behavior intervention planning',
        'Positive behavior support strategies',
        'Classroom management consultation',
        'Parent training in behavior management',
      ],
    },
    {
      title: 'Parent Support and Consultation',
      description: 'Resources and guidance to help parents support their children\'s educational journey.',
      details: [
        'Parent consultation sessions',
        'Educational advocacy support',
        'Home-school collaboration strategies',
        'Parenting workshops and seminars',
        'Resource recommendations',
      ],
    },
    {
      title: 'Professional Development',
      description: 'Training and workshops for educators and professionals working with children.',
      details: [
        'Teacher professional development',
        'Evidence-based intervention strategies',
        'Differentiated instruction techniques',
        'Assessment and progress monitoring',
        'Collaborative problem-solving',
      ],
    },
    {
      title: 'School Consultation',
      description: 'Collaborative services to support schools in meeting diverse student needs.',
      details: [
        'Response to Intervention (RTI) support',
        'Multi-tiered systems of support',
        'Special education consultation',
        'Program evaluation and development',
        'Staff training and support',
      ],
    },
    {
      title: 'College and Career Readiness',
      description: 'Support for students transitioning to higher education and career pathways.',
      details: [
        'College readiness assessment',
        'Career exploration and planning',
        'Study skills for college success',
        'Transition planning and support',
        'Self-advocacy skill development',
      ],
    },
  ];

  return (
    <Layout title="Services - Munich Educational Psychology">
      <div className="bg-white">
        {/* Header */}
        <div className="bg-primary-600 text-white">
          <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold sm:text-5xl">Our Services</h1>
            <p className="mt-4 text-xl">
              Comprehensive educational psychology services tailored to your needs.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-xl transition-shadow p-8"
              >
                <h2 className="text-2xl font-bold text-primary-600 mb-3">
                  {service.title}
                </h2>
                <p className="text-gray-700 mb-4">{service.description}</p>
                <h3 className="font-semibold text-gray-900 mb-2">What we offer:</h3>
                <ul className="space-y-2">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start text-gray-600">
                      <span className="text-primary-500 mr-2">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 bg-primary-50 rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Interested in Our Services?
            </h2>
            <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
              Contact us to learn more about how we can support you, your child, or your school.
              We offer initial consultations to discuss your specific needs and how we can help.
            </p>
            <Link href="/contact">
              <a className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700">
                Get in Touch
              </a>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
