

export const Footer = () => {
  return (
    <section className="bg-black text-white py-6 w-screen">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} E&E Agency. All rights reserved.
        </p>
      </div>
    </section>
  )
}
