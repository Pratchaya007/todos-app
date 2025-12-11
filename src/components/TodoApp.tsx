
import { FaCheckCircle, FaTrash } from "react-icons/fa";

interface TodoProp  {
  data: {
    id:number;
    text:string;
    completed:boolean;
  };
  completeTodo: (id : number) => void ;//ต้องเป็น ฟังก์ชัน รับค่า id (number) ตัวเดียว
  deleteTodo: (id: number) => void ; //รับ id → ลบรายการนั้น → ไม่ต้อง return อะไร
}


const TodoApp = ({data,completeTodo,deleteTodo} : TodoProp) => {
  return (
    <div className="flex justify-between my-2 px-4 py-2 rounded-xl bg-black">
      <p className={`${data.completed === true ? 'line-through': ''}`}>{data.text}</p>
      <div className="flex items-center gap-2">
        <FaCheckCircle onClick={() => completeTodo(data.id)}/>
        <FaTrash onClick={() => deleteTodo(data.id)}/>
      </div>
    </div>
  );
};
export default TodoApp;
