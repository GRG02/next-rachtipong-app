import Skillbt from "../../components/skillbt";

export default function Skills() {
  return (
    <div className="flex flex-col justify-center h-full gap-10 ml-10">
      <h1 className="text-5xl font-bold">My <span className="text-orange-500">Skills</span></h1>
      <Skillbt />
    </div>
  );
}
