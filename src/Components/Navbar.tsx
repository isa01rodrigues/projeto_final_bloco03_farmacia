import { Link } from "react-router-dom"

function Navbar() {
    return (
        <>
            <div className='w-full flex justify-center py-4
            			   bg-blue-600 text-white'>
            
                <div className="container flex justify-between text-lg mx-8">
                    
                   <Link to='/home' className="text-2xl font-bold">Farmácia Web</Link>

                    <div className='flex gap-4'>
                        Produtos
                        <Link to='/categorias' className='hover:underline'>Categoria</Link>
                        <Link to='/cadastrarCategoria' className='hover:underline'>Cadastrar Categoria</Link>

                        Perfil
                        Sair
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar