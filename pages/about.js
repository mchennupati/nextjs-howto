import Layout from '../components/Layout';

export default function About() {
  return (
    <Layout title="About - Munich Educational Psychology">
      <div className="bg-white">
        {/* Header */}
        <div className="bg-primary-600 text-white">
          <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold sm:text-5xl">About Us</h1>
            <p className="mt-4 text-xl">
              Learn more about our mission, values, and team.
            </p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Our Mission</h2>
            <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-500">
              To provide exceptional educational psychological services that empower individuals
              to reach their full potential through evidence-based assessment, intervention,
              and support.
            </p>
          </div>

          {/* Values */}
          <div className="mt-16">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Our Values</h2>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'Excellence',
                  description: 'We strive for the highest standards in all our services and maintain professional excellence through continuous learning and development.',
                },
                {
                  title: 'Integrity',
                  description: 'We operate with honesty, transparency, and ethical practice in all our professional relationships and services.',
                },
                {
                  title: 'Collaboration',
                  description: 'We believe in working together with families, schools, and communities to achieve the best outcomes.',
                },
                {
                  title: 'Compassion',
                  description: 'We approach every individual with empathy, understanding, and respect for their unique circumstances.',
                },
                {
                  title: 'Innovation',
                  description: 'We embrace new research and approaches to provide cutting-edge, evidence-based services.',
                },
                {
                  title: 'Empowerment',
                  description: 'We focus on building capacity and resilience in individuals, families, and communities.',
                },
              ].map((value, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-primary-600 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Our Approach */}
          <div className="mt-16">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Our Approach</h2>
            <div className="bg-gray-50 rounded-lg p-8">
              <p className="text-lg text-gray-700 mb-6">
                At Munich Educational Psychology, we believe in a holistic, collaborative approach
                to supporting educational and developmental needs. Our practice is grounded in:
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary-600 font-bold mr-3">•</span>
                  <span><strong>Evidence-Based Practice:</strong> Utilizing research-proven methods and interventions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 font-bold mr-3">•</span>
                  <span><strong>Individualized Assessment:</strong> Tailoring our approach to each person&apos;s unique needs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 font-bold mr-3">•</span>
                  <span><strong>Collaborative Partnership:</strong> Working closely with families, educators, and other professionals</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 font-bold mr-3">•</span>
                  <span><strong>Strengths-Based Focus:</strong> Building on existing capabilities and resources</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 font-bold mr-3">•</span>
                  <span><strong>Cultural Sensitivity:</strong> Respecting and incorporating diverse backgrounds and perspectives</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Qualifications */}
          <div className="mt-16">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Our Team</h2>
            <div className="bg-primary-50 rounded-lg p-8">
              <p className="text-lg text-gray-700 mb-4">
                Our team consists of highly qualified educational psychologists with extensive
                experience in assessment, intervention, and consultation. We hold:
              </p>
              <ul className="space-y-2 text-gray-700 ml-6">
                <li>• Advanced degrees in Educational Psychology</li>
                <li>• Professional licenses and certifications</li>
                <li>• Specialized training in various assessment tools and intervention methods</li>
                <li>• Ongoing professional development and supervision</li>
                <li>• Experience working with diverse populations and settings</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
