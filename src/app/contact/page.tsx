import { submitContact } from './actions';

export default function ContactPage() {
  return (
    <div className="py-10 md:py-16 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl text-white md:text-5xl font-bold text-center mb-12 md:mb-16 text-gray-900">
        Contact
      </h1>

      <form action={submitContact} className="space-y-6 bg-white rounded-xl shadow border border-gray-200 p-8 md:p-10">
        <div>
          <label htmlFor="name" className="block text-lg font-medium text-gray-700 mb-2">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-lg font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-lg font-medium text-gray-700 mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-y"
          />
        </div>

        <button
          type="submit"
          className="w-full text-black bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}