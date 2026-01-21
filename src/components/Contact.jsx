

const Contact = () => (
  <section id="contact" className="p-10">
    <h2 className="text-2xl font-bold mb-4">Contact</h2>
    <motion.form 
      initial={{ x: -100, opacity: 0 }} 
      animate={{ x: 0, opacity: 1 }} 
      transition={{ duration: 1 }}
      className="flex flex-col gap-4 max-w-md"
    >
      <input type="text" placeholder="Name" className="p-2 border rounded-md" />
      <input type="email" placeholder="Email" className="p-2 border rounded-md" />
      <textarea placeholder="Message" className="p-2 border rounded-md" />
      <button className="bg-blue-500 text-white p-2 rounded-md">Send</button>
    </motion.form>
  </section>
);

export default Contact;
