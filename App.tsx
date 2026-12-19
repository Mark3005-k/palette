import { useState } from 'react'
import type {Color, Role} from './types'

const ROLES: { value: Role; title: string }[] = [
  { value: 'primary', title: 'Основний' },
  { value: 'secondary', title: 'Додатковий' },
  { value: 'accent', title: 'Акцент' },
  { value: 'background', title: 'Фон' },
  { value: 'text', title: 'Текст' },
]




function getRoleTitle(role: Role): string {
  const foundRole = ROLES.find((r) => r.value === role)
  return foundRole ? foundRole.title : ''
}
function App() {


  const [colors, setColors] = useState<Color[]>([])
  const [hex, setHex] = useState<string>('#ffffff')
  const [role, setRole] = useState<Role>('primary')
  const [label, setLabel] = useState<string>('')


  function handleDelete(colorId:string){
  setColors(colors.filter((color) => color.id !== colorId))
  }

  function handleColorChange(event: React.ChangeEvent<HTMLInputElement>){
    setHex(event.target.value)

  }

  function handleRoleChange(event: React.ChangeEvent<HTMLSelectElement>){
    setRole(event.target.value as Role)
  }

  function handleLabelChange(event: React.ChangeEvent<HTMLInputElement>){
    setLabel(event.target.value.trim())
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>){
  event.preventDefault()
  const newColor: Color = { 
    id: crypto.randomUUID(),
    role: role, 
    label: label || 'Без назви', 
    hex: hex 
  }    
  setColors([...colors, newColor])
  setLabel('')
  }

  
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
      <h1 className="mb-8 text-3xl font-bold">Мої палітри</h1>
      <form onSubmit={handleSubmit}>
        <label>Колір:
            <input type="color" value={hex} onChange={handleColorChange} />
        </label>
        <label>Роль:
            <select value={role} onChange={handleRoleChange}>
                <option value="primary">Primary</option>
                <option value="accent">Accent</option>
                <option value="background">Background</option>
                <option value="text">Text</option>
                <option value="secondary">Secondary</option>
            </select>
        </label>
        <label>Назва:
            <input type="text" placeholder="Наприклад для кнопки або посилання" value={label} onChange={handleLabelChange} />
        </label>
        <button type="submit">Додати колір</button>
      </form >
      { colors.length === 0 ? <p className="text-slate-500">Ще не додано жодного кольору</p> :(     
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5"> 
        {colors.map((color) => { 
          return (<div key={color.id} className="flex flex-col items-center">
            <div className="w-45 h-45 rounded-full" style={{ backgroundColor: color.hex }} ></div>
            <p className="mt-2 text-sm font-medium">{color.label}</p>
            <p className="text-xs text-slate-500">{color.hex.toUpperCase()}--{getRoleTitle(color.role)}</p>
            <button className='mt-3 bg-black text-white text-sm hover:underline' onClick={() => handleDelete(color.id)}>Видалити</button>
          </div>)
        })}
      </div>)  }  
    </main>
  )
}

export default App
