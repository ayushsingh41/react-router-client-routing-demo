export default function Contact() {
  return (
    <div className="bg-white p-6 rounded shadow-sm">
      <h2 className="text-2xl font-bold">Contact Us</h2>
      <p className="text-gray-600 mt-2">Questions? Fill the form below.</p>
      <form className="mt-4 grid gap-3">
        <input placeholder="Your name" className="border px-3 py-2 rounded" />
        <input placeholder="Your email" className="border px-3 py-2 rounded" />
        <textarea placeholder="Message" className="border px-3 py-2 rounded h-24" />
        <button className="w-32 px-3 py-2 bg-blue-600 text-white rounded">Send</button>
      </form>
    </div>
  )
}