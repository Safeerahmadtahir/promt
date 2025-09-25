import Header from '@/app/components/header';
import Footer from '@/app/components/footer';
import Button from '@/app/components/button';

const ContactPage = () => (
  <>
    <Header />
    <main className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Name" className="border p-2 rounded" />
        <input type="email" placeholder="Email" className="border p-2 rounded" />
        <textarea placeholder="Message" className="border p-2 rounded h-32"></textarea>
        <Button>Send Message</Button>
      </form>
    </main>
    <Footer />
  </>
);

export default ContactPage;
