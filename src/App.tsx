import { useEffect, useState } from "react"
import TodoApp from "./components/TodoApp";


interface Datanew {
  id:number,
  text:string,
  completed:boolean,
}

const App = () => {
  const [input,setInput] = useState<string>("")
  const [todos,setTodos] = useState<Datanew[]>([]);

  // 👉 โหลดจาก localStorage ตอนเริ่ม
  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  // 👉 บันทึกลง localStorage ทุกครั้งที่ todos เปลี่ยน
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e:any) => {
    e.preventDefault();
    if(!input.trim()) return; //ถ้า input ไม่มีข้อมูลให้ออกจาก fn นี้เลยนะ
    const newTodo = {//สร้าง obj ใหม่ของ todo
      id:Date.now(),
      text:input,
      completed:false,
    }
    //เพิ่มเข้าไปใน array → setTodos([...item, newTodo])
    setTodos((item) => [...item,newTodo]);
    setInput("");
  }
  // fn loop data id in settodos ถ้า id ตรงกับตัวที่กด → เปลี่ยน completed = true ถ้าไม่ตรง → ส่ง todo เดิมกลับไป
  const completeTodo = (id:number) => {
    setTodos(
      todos.map((todo)=> 
        todo.id === id ? {...todo,completed:true} : todo
      )
    )
  }
  const deleteTodo = (id:number) => {//❌ 4. ฟังก์ชัน deleteTodo กรองตัวที่ไม่ใช่ id ที่กด
    setTodos(todos.filter((todo)=> todo.id !== id))
  }

  return (
    <>
      <div className="bg-sky-400 min-h-screen flex justify-center items-center">
        <div className="max-w-2xl w-[60%] rounded-xl bg-purple-500 shadow-xl">
          <h1 className="text-center font-bold text-white text-2xl">Todos for the day</h1>
          <form className="flex justify-center items-center my-8 px-5" onSubmit={addTodo}>
            <input type="text" name="" id="" placeholder="Add todo" className="flex-1 border py-1 border-neutral-400 rounded-xl placeholder:text-white/30 pl-3 outline-none" onChange={(e)=>setInput(e.target.value)}/>
            <button type="submit"  className="ml-2 bg-white py-1 px-4 rounded-xl font-semibold border shadow-2xl border-neutral-300">Add todo</button>
          </form>
          <div className="text-center font-bold text-white text-lg text-shadow-md px-5">
            <h1 className="mb-5">Todos</h1>
            {
              todos.map((data,index)=>{
                return <TodoApp key={index} data={data} completeTodo={completeTodo} deleteTodo={deleteTodo}/>
              })
            }
          </div>
        </div>
      </div>
    </>
  )
}
export default App
