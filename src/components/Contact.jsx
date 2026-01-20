import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-10 bg-slate-950">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-4xl font-bold text-center mb-12"
      >
        <span className="text-white">Get In </span>
        <span className="text-blue-500">Touch</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">

        {/* LEFT INFO */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <p className="text-gray-400 mb-6">
            Let’s connect. Feel free to reach out for collaborations or opportunities.
          </p>

          <div className="space-y-4 text-gray-300">
            <p>📍 Location: Berhampur, Odisha</p>
            <p>📧 Email: sambitpanigrahi09@email.com</p>
            <p>📞 Phone: +91 7077667906</p>
          </div>

          <div className="flex gap-6 mt-6 text-2xl">
            <a className="hover:text-blue-500 transition" href="https://github.com/sambit-panigrahi">
              <FaGithub />
            </a>
            <a className="hover:text-blue-500 transition" href="www.linkedin.com/in/sambit-panigrahi-web">
              <FaLinkedin />
            </a>
            <a className="hover:text-blue-500 transition" href="https://x.com">
              <FaTwitter />
            </a>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.form
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-slate-900 p-8 rounded-xl space-y-4"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 bg-slate-800 border border-slate-700 rounded text-white"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 bg-slate-800 border border-slate-700 rounded text-white"
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full p-3 bg-slate-800 border border-slate-700 rounded text-white"
          />
          <button className="w-full bg-blue-500 py-3 rounded text-white hover:bg-blue-600 transition">
            Send Message
          </button>
        </motion.form>

      </div>
    </section>
  );
};

export default Contact;
