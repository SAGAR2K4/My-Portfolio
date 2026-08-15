import { Send } from "lucide-react";

function ContactForm() {
  return (
    <form
      className="
        rounded-2xl
        border
        border-zinc-800
        bg-white/5
        p-8
        backdrop-blur-md
      "
    >
      <div className="space-y-6">
        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            className="
              w-full
              rounded-xl
              border
              border-zinc-700
              bg-zinc-900/60
              px-4
              py-3
              text-white
              outline-none
              transition-all
              duration-300
              placeholder:text-zinc-500
              focus:border-red-500
              focus:ring-2
              focus:ring-red-500/20
            "
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="
              w-full
              rounded-xl
              border
              border-zinc-700
              bg-zinc-900/60
              px-4
              py-3
              text-white
              outline-none
              transition-all
              duration-300
              placeholder:text-zinc-500
              focus:border-red-500
              focus:ring-2
              focus:ring-red-500/20
            "
          />
        </div>

        {/* Subject */}
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Subject
          </label>

          <input
            type="text"
            placeholder="Subject"
            className="
              w-full
              rounded-xl
              border
              border-zinc-700
              bg-zinc-900/60
              px-4
              py-3
              text-white
              outline-none
              transition-all
              duration-300
              placeholder:text-zinc-500
              focus:border-red-500
              focus:ring-2
              focus:ring-red-500/20
            "
          />
        </div>

        {/* Message */}
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Message
          </label>

          <textarea
            rows={6}
            placeholder="Write your message..."
            className="
              w-full
              resize-none
              rounded-xl
              border
              border-zinc-700
              bg-zinc-900/60
              px-4
              py-3
              text-white
              outline-none
              transition-all
              duration-300
              placeholder:text-zinc-500
              focus:border-red-500
              focus:ring-2
              focus:ring-red-500/20
            "
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="
            inline-flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-red-500
            px-6
            py-3
            font-semibold
            text-white
            transition-all
            duration-300
            hover:bg-red-600
            hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]
          "
        >
          <Send size={18} />
          Send Message
        </button>
      </div>
    </form>
  );
}

export default ContactForm;