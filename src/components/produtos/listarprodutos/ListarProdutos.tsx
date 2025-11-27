import { useEffect, useState } from "react";
import CardProdutos from "../cardprodutos/CardProdutos"
import type Produto from "../../../models/Produto";


import { listar } from "../../../services/Service";
import { SyncLoader } from "react-spinners";

function ListarProdutos() {
	// Definir os estados
	const [produtos, setProdutos] = useState<Produto[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false);

	// Criar a função -- começa com a estrutura geral try-catch-finally, depois preenche
	async function buscarProdutos() {
		setIsLoading(true);
		try {
			await listar('/produtos', setProdutos)
		} catch {
			alert('Erro ao listar todos os produtos')
		} finally {
			setIsLoading(false);
		}
	}

	// Fazer a função startar
	useEffect(() => {
		buscarProdutos();
	}, [produtos.length])


	return (
		<>
			{/* chamar a animação: */}
			{
				isLoading && (
					<div className="flex justify-center w-full my-8">
						<SyncLoader
							color="#312e81"
							size={32}
						/>
					</div>
				)

			}

			<div className="flex justify-center w-full bg-slate-100 min-h-[70vh] overflow-x-hidden">
				<div className="box-border w-full px-4 py-4 mt-8 max-w-8xl sm:px-6 md:px-8 lg:px-12 md:py-6">

					{
						(!isLoading && produtos.length === 0) && (
							<span className="text-3xl text-center my-8">
								Nenhum Produto foi encontrado!
							</span>
						)
					}


					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
						
						{/* Map: percorrer arrays (produtos) e gerar um novo array modificado. */}
						{
							produtos.map((produto) => (
								<CardProdutos key={produto.id} produto={produto}/>
							))
						}
						{/* Ele pega cada item do array e retorna um componente React para cada um. */}
						{/* Exemplo: key= é a chave primaria do card -- pega a chave e retorna cada produto da lista de produtos */}
						
						<CardProdutos />

					</div>
				</div>
			</div>
		</>
	)
}

export default ListarProdutos
