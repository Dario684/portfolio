function Contact() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Contattami</h1>
      <form className="mt-4">
        <input type="text" placeholder="Nome" className="block mb-2 p-2 border" />
        <input type="email" placeholder="Email" className="block mb-2 p-2 border" />
        <textarea placeholder="Messaggio" className="block mb-2 p-2 border"></textarea>
        <button type="submit" className="bg-blue-500 text-white p-2">Invia</button>
      </form>
    </div>
  );
}

export default Contact;