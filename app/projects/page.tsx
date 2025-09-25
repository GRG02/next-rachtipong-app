import Slider from "../../components/slider";

export default function Projects() {
  return (
    <div className="flex flex-col justify-center h-full gap-8 ml-10">
      <h1 className="text-5xl font-bold">Featured <span className="text-orange-500">Projects</span></h1>
      <div>
        <h1 className="text-2xl">Manage Task App - fullstack web development</h1>
        <p className="text-1xl mt-4 text-gray-500">Here&apos;s my latest project built with Next.js and Laravel, using TailwindCSS on the front-end. <br/>Watch the video to see the responsive landing page in action!</p>
      </div>
      <Slider />
    </div>
  );
}
