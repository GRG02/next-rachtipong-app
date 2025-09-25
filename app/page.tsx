export default function Home() {
  return (
    <div className="flex flex-col justify-center h-full gap-10 ml-10">
      <h1 className="text-4xl">Lets Work <span className="text-orange-500">Together !</span></h1>
      <h1 className="text-5xl font-bold">Hi From <span className="text-orange-500">Rachtipong</span>, <br/>Interactive Designer & Fullstack <br/>Web Developer</h1>
      <p className="text-2xl">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Temporibus eveniet ea nulla sapiente eum laudantium tempore quas neque, molestiae odit nihil fuga ullam explicabo id adipisci minus! Dignissimos, ipsa voluptates?</p>
      <div className="flex flex-row gap-10">
        <div className="flex flex-col justify-start gap-2 w-25">
          <p className="text-5xl text-orange-500">3 +</p>
          <p className="text-1.5xl">Years of Experience</p>
        </div>
        <div className="flex flex-col justify-start gap-2 w-25">
          <p className="text-5xl text-orange-500">10 +</p>
          <p className="text-1.5xl">Years of Experience</p>
        </div>
      </div>
    </div>
  );
}
