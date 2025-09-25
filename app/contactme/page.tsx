export default function Contactme() {
  return (
    <div className="flex flex-col justify-center h-full gap-8 ml-10">
      <h1 className="text-5xl font-bold">Contact <span className="text-orange-500">Me</span></h1>
      <h1 className="text-2xl">Let’s get in touch!</h1>
      <div className="w-full grid grid-cols-2 gap-6 px-5">
        <input
          type="text"
          placeholder="Email"
          className="w-full border-b-2 border-gray-500 focus:border-orange-500 outline-none placeholder-orange-500 py-2 transition-colors duration-300"
        />
        <input
          type="text"
          placeholder="Phone"
          className="w-full border-b-2 border-gray-500 focus:border-orange-500 outline-none placeholder-orange-500 py-2 transition-colors duration-300"
        />
        <input
          type="text"
          placeholder="Name"
          className="w-full border-b-2 border-gray-500 focus:border-orange-500 outline-none placeholder-orange-500 py-2 transition-colors duration-300"
        />
        <input
          type="text"
          placeholder="Address"
          className="w-full border-b-2 border-gray-500 focus:border-orange-500 outline-none placeholder-orange-500 py-2 transition-colors duration-300"
        />
        <textarea
          placeholder="Content"
          className="w-full border-b-2 border-gray-500 focus:border-orange-500 outline-none placeholder-orange-500 py-2 h-40 resize-y transition-colors duration-300"
        />
      </div>
      <div className="flex flex-row items-center">
        <input
          type="checkbox"
          className="w-5 h-5 ml-5 mr-2 border-2 border-gray-400 rounded accent-orange-500 cursor-pointer"
        />
        <span>I would like to receive the newsletter.</span>
      </div>
      <button className='bg-orange-500 w-1/2 h-12 rounded-2xl p-2 ml-5 mt-5 text-white text-2xl cursor-pointer'>Submit</button>
    </div>
  );
}
