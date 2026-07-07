import CardCategoria from "../cardCategoria/CardCategoria";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { buscar } from "../../../services/Service";
import type Categoria from "../../../models/Categoria";
import { SyncLoader } from "react-spinners";

function ListaCategoria() {
  const navigate = useNavigate();

  const [categoria, setCategoria] = useState<Categoria[]>([]);

 const [isLoading, setIsLoading] = useState<boolean>(false)

  async function buscarCategoria() {
    try {
      await buscar("/categoria", setCategoria, {});
    } catch (error: any) {
      console.log(error);
    }
  }

  useEffect(() => {
    buscarCategoria();
  }, []);

  return (
    <>
      {isLoading && <SyncLoader color="#312e81" size={32} />}

      <div className="flex justify-center w-full my-4">
        <div className="container flex flex-col">
          {!isLoading && categoria.length === 0 && (
            <span className="text-3xl text-center my-8">
              Nenhuma Categoria foi encontrado!
            </span>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoria.map((categorias) => (
              <CardCategoria key={categorias.id} categorias={categorias} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default ListaCategoria;
