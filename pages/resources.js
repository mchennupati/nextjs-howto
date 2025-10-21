import Layout from '../components/Layout';
import Link from 'next/link';

export default function Resources() {
  const resourceCategories = [
    {
      title: 'For Parents',
      resources: [
        {
          name: 'Supporting Your Child\'s Learning',
          description: 'Strategies and tips for creating a positive learning environment at home.',
        },
        {
          name: 'Understanding Learning Differences',
          description: 'Information about common learning challenges and how to support children.',
        },
        {
          name: 'Homework and Study Tips',
          description: 'Practical advice for helping with homework and developing study skills.',
        },
        {
          name: 'Communication with Schools',
          description: 'Guidelines for effective collaboration with teachers and school staff.',
        },
      ],
    },
    {
      title: 'For Educators',
      resources: [
        {
          name: 'Differentiated Instruction',
          description: 'Techniques for meeting diverse learning needs in the classroom.',
        },
        {
          name: 'Classroom Management Strategies',
          description: 'Evidence-based approaches to creating positive learning environments.',
        },
        {
          name: 'Assessment Best Practices',
          description: 'Guidelines for effective student assessment and progress monitoring.',
        },
        {
          name: 'Supporting Students with Special Needs',
          description: 'Resources for inclusive education and individualized support.',
        },
      ],
    },
    {
      title: 'For Students',
      resources: [
        {
          name: 'Study Skills and Organization',
          description: 'Tools and techniques for effective studying and time management.',
        },
        {
          name: 'Test-Taking Strategies',
          description: 'Tips for reducing test anxiety and improving performance.',
        },
        {
          name: 'Self-Advocacy Skills',
          description: 'Learning to communicate your needs and seek appropriate support.',
        },
        {
          name: 'Stress Management',
          description: 'Techniques for managing academic stress and maintaining well-being.',
        },
      ],
    },
  ];

  const faqs = [
    {
      question: 'What is an educational psychologist?',
      answer: 'An educational psychologist is a professional who specializes in understanding how people learn and develop. They apply psychological principles to educational settings to support students, families, and educators.',
    },
    {
      question: 'When should I consider seeking educational psychology services?',
      answer: 'Consider seeking services if your child is experiencing academic difficulties, behavioral challenges, learning differences, or if you need guidance on educational planning and support strategies.',
    },
    {
      question: 'What happens during an assessment?',
      answer: 'An assessment typically involves interviews, observations, and standardized tests to evaluate cognitive abilities, academic skills, and learning profiles. The process is individualized based on the referral question and needs.',
    },
    {
      question: 'How long does an assessment take?',
      answer: 'The duration varies depending on the scope of the assessment. A comprehensive evaluation typically requires multiple sessions over several weeks, followed by report writing and feedback.',
    },
    {
      question: 'Will assessment results be shared with the school?',
      answer: 'Results are shared only with your written consent. We work collaboratively with families to determine what information should be shared and how to best support implementation of recommendations.',
    },
    {
      question: 'Do you work with schools directly?',
      answer: 'Yes, we offer consultation services to schools and can collaborate with educators to implement support strategies and interventions when families consent to such collaboration.',
    },
  ];

  return (
    <Layout title="Resources - Munich Educational Psychology">
      <div className="bg-white">
        {/* Header */}
        <div className="bg-primary-600 text-white">
          <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold sm:text-5xl">Resources</h1>
            <p className="mt-4 text-xl">
              Helpful information and resources for parents, educators, and students.
            </p>
          </div>
        </div>

        {/* Resource Categories */}
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {resourceCategories.map((category, index) => (
              <div key={index}>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">{category.title}</h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {category.resources.map((resource, idx) => (
                    <div
                      key={idx}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                    >
                      <h3 className="text-lg font-semibold text-primary-600 mb-2">
                        {resource.name}
                      </h3>
                      <p className="text-gray-600">{resource.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* FAQs Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Resources */}
          <div className="mt-16 bg-primary-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Looking for More Information?
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              We regularly update our resources and offer workshops, webinars, and information
              sessions. Contact us to learn about upcoming events or to request specific resources.
            </p>
            <Link href="/contact">
              <a className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700">
                Contact Us
              </a>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
