import { useState } from "react";


export default function SortScreen() {
  const [names, setNames] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [sortedName, setSortedName] = useState<string | null>(null);

  const addName = () => {
    if (name.trim() !== "") {
      setNames([...names, name.trim()]);
      setName("");
    }
  };

  const roletName = async () => {
    for (let i = 30; i > 0; i--) {
      const randomIndex2 = Math.floor(Math.random() * names.length);
      setSortedName(names[randomIndex2]);
      await new Promise(resolve => setTimeout(resolve,  100));
    }
  };

  const sortName = async () => {
    if (names.length > 2) {
      const randomIndex = Math.floor(Math.random() * names.length);
      await roletName();
      setSortedName(names[randomIndex]);
    }
  };

    return (
        <>
            <h1 className="text-4xl text-center">Sorteador de Nomes</h1>
            <p className="text-xl text-center mb-4">Adicione pelo menos 3 nomes para fazer um sorteio</p>
            <div className="flex justify-between gap-4 mb-4">
            <input type="text" className="w-full border border-indigo-200 rounded px-4 focus:outline-indigo-300" onChange={(e) => setName(e.target.value)} value={name} />
            <button className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-700 transition" onClick={addName}>Adicionar</button>
            </div>
            <div className="w-full flex items-center justify-center mb-4">
            <button className={`bg-indigo-500 text-white text-xl w-1/4 px-4 py-2 rounded ${names.length < 3 && 'disabled'} hover:bg-indigo-700 transition`} disabled={names.length < 3} onClick={sortName}>Sortear</button>
            </div>
            <div id="add-names" className={`w-full border border-gray-200 rounded p-2 ${names.length === 0 && 'flex items-center'} justify-center min-h-32 max-h-[350px] overflow-y-auto`}>
            {names.length > 0 ? (
                names.map((n, index) => (
                <div className="w-full p-2 mb-2 flex items-center justify-between border border-indigo-200 rounded-lg hover:bg-indigo-200 hover:-translate-y-1 transition" key={index}>
                    <span key={index} className="text-lg text-gray-700 mr-2">{n}</span>
                    <button className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-400 transition" onClick={() => setNames(names.filter((_, i) => i !== index))}>Remover</button>
                </div>
                ))
            ) :
                <p className="text-gray-500">Nenhum nome adicionado ainda</p>
            }
            </div>
            <div className="w-full flex items-center justify-center mt-4">
            <span className="text-center text-3xl text-gray-400">{sortedName ? sortedName : "Nome Sorteado..."}</span>
            </div>
        </>
    )
}