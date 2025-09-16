import React from "react";

const Contact = () => {
  return (
    <section className="bg-gray-700">
      <div className="py-8 lg:py-16 px-4 mx-auto max-w-screen-md">
        <h2 className="mb-4 text-4xl text-white font-extrabold text-center">Contactame</h2>

        <form action="#" className="space-y-8">
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-blue-500">Su correo electronico</label>
            <input type="email" placeholder="correo@gmail.com" className="bg-gray-700 border border-gray-500 text-white text-sm rounded-lg block w-full p-2.5" />
          </div>

          <div>
            <label htmlFor="asunto" className="block mb-2 text-sm font-medium text-blue-500">Asunto</label>
            <input type="text" placeholder="Su asunto.." className="bg-gray-700 border border-gray-500 text-white text-sm rounded-lg block w-full p-2.5" />
          </div>

          <div>
            <label htmlFor="mensaje" className="block mb-2 text-sm font-medium text-blue-500">Su mensaje</label>
            <textarea rows="6" placeholder="Escribe tu mensaje.." className="bg-gray-700 border border-gray-500 text-white text-sm  rounded-lg block w-full p-2.5"/>
          </div>

          <button className="py-3 px-5 text-sm font-medium text-white text-center rounded-lg bg-blue-500 hover:bg-blue-600 transition-all">Enviar mensaje</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
