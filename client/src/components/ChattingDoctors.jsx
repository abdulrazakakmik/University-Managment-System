import { img1, img2, img3, img6, img7, img8, img4, img5, img9 } from '../assets/index'
import useFetch from '../hooks/useFetch';
import Cookies from "js-cookie";

export default function ChattingDoctors({ setMessageList, selectedDoctor, setSelectedDoctor}){
  const id = Cookies.get('id');
  const { data, loading, error } = useFetch(`distinctDoctors/${id}`);
  const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9];

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading doctors</div>;

  return (
    <div>
      {data?.map((doctor, index) => {
        const isSelected = selectedDoctor?.doctor_id === doctor.doctor_id;
        return(
          <div 
          key={index} 
          className={`flex flex-row py-4 px-2 justify-center items-center
           border-b-2 hover:cursor-pointer hover:opacity-40 transition delay-400 
          ${isSelected ? ' border-blue-500 opacity-40' : ''}`}
          onClick={() => {
                setSelectedDoctor(doctor);
                setMessageList([]);
              }}
          >
            <div className="w-1/4">
              <img src={images[index % images.length]} className="object-cover h-12 w-12 rounded-full" alt={doctor.doctor_name} />
            </div>
            <div className="w-full">
              <div className="text-lg font-semibold">{doctor.doctor_name}</div>
              <span className="text-gray-500">Click to chat</span>
            </div>
          </div>
        )
      })
    }
    </div>
  );
}
