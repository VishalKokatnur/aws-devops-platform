import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CompareCourses() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-10">
        <h1 className="text-5xl font-bold text-center text-blue-700 mb-10">
          Compare AWS DevOps Courses
        </h1>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-5">
              AWS DevOps
            </h2>

            <ul className="space-y-4 text-lg">
              <li>📅 Duration: 6 Months</li>
              <li>💰 Fees: ₹45,000</li>
              <li>🏆 Certification Included</li>
              <li>🧑‍🏫 Live Training</li>
              <li>☁ AWS + Docker + Jenkins</li>
            </ul>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-green-600 mb-5">
              Docker & Kubernetes
            </h2>

            <ul className="space-y-4 text-lg">
              <li>📅 Duration: 4 Months</li>
              <li>💰 Fees: ₹30,000</li>
              <li>🏆 Certification Included</li>
              <li>🧑‍🏫 Practical Sessions</li>
              <li>🐳 Docker + Kubernetes</li>
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default CompareCourses;