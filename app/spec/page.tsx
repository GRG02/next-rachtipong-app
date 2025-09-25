import CodeOffIcon from '@mui/icons-material/CodeOff';
import LanguageIcon from '@mui/icons-material/Language';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

export default function Spec() {
  const data = [
    { title: 'Front end-developer', para: 'Front-end is where I weave code and creativity to shape captivating and user-centric digital experiences.', icon: <CodeOffIcon fontSize='large' /> },
    { title: 'UI/UX Designer', para: 'UI/UX design is my palette for blending art and user psychology into seamless and delightful interactions.', icon: <LanguageIcon fontSize='large' /> },
    { title: 'Graphic designer', para: 'As a graphic designer, I transform ideas into visually striking and impactful designs.', icon: <EditOutlinedIcon fontSize='large' /> },
  ];

  return (
    <div className="flex flex-col justify-center h-full gap-8 ml-10">
      <h1 className="text-5xl font-bold">
        My <span className="text-orange-500">Specializations</span>
      </h1>
      {data.map((item, index) => (
        <div key={index} className="flex flex-col justify-start p-6 w-full border-2 rounded-3xl border-orange-500">
          <div className='flex items-center justify-between w-full'>
            <p className='text-2xl font-bold'>{item.title}</p>
            <span className='text-orange-500'>{item.icon}</span>
          </div>
          <p className='text-2xl mt-2 text-gray-500'>{item.para}</p>
        </div>
      ))}
    </div>
  );
}
