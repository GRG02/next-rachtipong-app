export default function Skillbt() {
    const data = [
        { name: "React", img: "/React.png", percent: 60 },
        { name: "Figma", img: "/Figma.png", percent: 85 },
        { name: "HTML/CSS", img: "/Css.png", percent: 80 },
        { name: "Next.js", img: "/Nextjs.png", percent: 80 },
        { name: "JavaScript", img: "/Js.png", percent: 60 },
        { name: "Github", img: "/Git.png", percent: 90 },
    ];

    return (
        <div className="grid grid-cols-4 gap-5">
            {data.map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                    <button
                        className="relative flex items-center justify-center w-45 h-60 rounded-full border-2 border-gray-400 bg-transparent shadow-md transition-all duration-300 hover:border-orange-500 active:scale-95 group"
                    >
                        <div>
                            <img
                                src={item.img}
                                alt={item.name}
                                className="w-24 h-24 object-contain transition-all duration-300 filter brightness-0 invert group-hover:brightness-100 group-hover:invert-0"
                            />
                            <p className="text-orange-500 text-2xl mt-8">
                                {item.percent}%
                            </p>
                        </div>
                    </button>
                    <p className="mt-3 text-2xl font-medium text-white">{item.name}</p>
                </div>
            ))}
        </div>
    );
}
