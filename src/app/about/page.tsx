import Header from '@/app/components/header';
import Footer from '@/app/components/footer';

const AboutPage = () => (
  <>
    <Header />
    <main className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">About Us</h1>
      <img src="/bos.jpg" alt="About us" className="w-full h-250 object-cover mb-4 rounded-lg" />
      <p className="text-gray-700">
       My name is Safeer Rajput. I am a motivated and curious individual who enjoys learning new skills and exploring creative ideas. I have an interest in technology and personal growth, and I always look forward to improving myself and achieving my goals MyShop is dedicated to bringing you the best products at the best prices. Quality and customer satisfaction are our top priorities.
      </p>
    </main>
    <Footer />
  </>
);

export default AboutPage;
