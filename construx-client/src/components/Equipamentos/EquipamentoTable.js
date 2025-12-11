import React, { useEffect, useState } from "react";
import { getEquipamentos, deleteEquipamento } from "../../services/api";

export default function EquipamentoTable({ onEditar, refresh }) {
    const [lista, setLista] = useState([]);
    const [loading, setLoading] = useState(true);

    const carregar = async () => {
        try {
            setLoading(true);
            const resp = await getEquipamentos();
            setLista(resp.data);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        carregar();
    }, [refresh]);

    if (loading)
        return <p className="mt-6 text-gray-600">Carregando...</p>;

    if (!lista.length)
        return <p className="mt-6 text-gray-600">Nenhum equipamento cadastrado.</p>;

    return (
        <div className="bg-white rounded-lg shadow border border-construx-lightGray overflow-hidden">
            <table className="w-full text-left border-collapse">
                <thead className="bg-construx-green text-white">
                    <tr>
                        <th className="border p-2">Nome</th>
                        <th className="border p-2">Tipo</th>
                        <th className="border p-2">Status</th>
                        <th className="border p-2 text-center">Ações</th>
                    </tr>
                </thead>

                <tbody>
                    {lista.map((e) => (
                        <tr
                            key={e.idEquipamento}
                            className="hover:bg-gray-50 transition"
                        >
                            <td className="border p-2">{e.nome}</td>
                            <td className="border p-2">{e.tipo}</td>
                            <td className="border p-2">{e.status}</td>
                            <td className="border p-2">
                                <div className="flex gap-2 justify-center">
                                    <button
                                        className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600"
                                        onClick={() => onEditar(e)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        className="bg-construx-red text-white px-3 py-1 rounded-md hover:bg-red-600"
                                        onClick={async () => {
                                            if (window.confirm("Excluir equipamento?")) {
                                                await deleteEquipamento(e.idEquipamento);
                                                carregar();
                                            }
                                        }}
                                    >
                                        Excluir
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
