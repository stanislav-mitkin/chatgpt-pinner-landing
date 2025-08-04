export default function Home() {
  return (
    <>
      <header className="bg-purple-400 text-white p-6">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold">ChatGPT Chat Pinner</h1>
          <p className="text-lg">
            Pin important ChatGPT conversations for quick access.
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">About the Extension</h2>
          <p>
            ChatGPT Chat Pinner is a Chrome extension that helps you organize
            and revisit important ChatGPT chats by pinning them for future
            reference.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">How It Works</h2>
          <p>
            After installing the extension, you&apos;ll see a pin icon next to your
            ChatGPT chats. Click it to pin the conversation. Your pinned chats
            will be stored locally and easily accessible from the extension
            popup.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">Contact</h2>
          <p>
            For support or feedback, contact us at:{" "}
            <a
              href="mailto:browser.tools.dev@gmail.com"
              className="text-purple-600 underline"
            >
              browser.tools.dev@gmail.com
            </a>
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">Privacy Policy</h2>
          <p>
            ChatGPT Chat Pinner does not collect, store, or transmit any
            personal data. All pinned data is stored locally in your browser and
            never sent to any server.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">Terms of Service</h2>
          <p>
            By using ChatGPT Chat Pinner, you agree not to misuse the extension
            or reverse-engineer its functionality. The extension is provided &quot;as
            is&quot;, without warranties of any kind.
          </p>
        </section>
      </main>

      <footer className="bg-gray-100 p-4 text-center text-sm text-gray-500">
        &copy; 2025 ChatGPT Chat Pinner. All rights reserved.
      </footer>
    </>
  );
}
