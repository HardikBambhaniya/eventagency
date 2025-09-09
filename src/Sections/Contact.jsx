


export const Contact = () => {
  return (<>
    <section className="bg-black py-24 text-white" id="contact">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
            Get in Touch with <span className="text-cyan-400">Us</span>
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Have questions or want to collaborate? We'd love to hear from you!
        </p>
        <form className="max-w-2xl mx-auto space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <textarea
            placeholder="Your Message"
            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 h-32"
            ></textarea>
            <button
            type="submit"
            className="w-full bg-cyan-700 text-white py-3 rounded-lg hover:bg-cyan-500 transition duration-300"
            >
            Send Message
            </button>
        </form>
      </div>
    </section>
    </>
  )
}
