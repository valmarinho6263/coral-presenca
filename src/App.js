import { useState, useEffect } from "react";

function App() {
  const [coristas, setCoristas] = useState([
    { nome: "Adercy Candida Vasconcelos", naipe: "", presente: false },
    { nome: "Alba Valeria Alencar", naipe: "", presente: false },
    { nome: "Alessandra R de F Nery Alves", naipe: "", presente: false },
    { nome: "Alexandre de Lima Ferreira", naipe: "", presente: false },
    { nome: "Alexandre Raisky", naipe: "", presente: false },
    { nome: "Anselma Felix da Silva", naipe: "", presente: false },
    { nome: "Carmen Lucia dos Santos Gomes", naipe: "", presente: false },
    { nome: "Claudia Lemos Araujo", naipe: "", presente: false },
    { nome: "Daliane F de A Carvalho", naipe: "", presente: false },
    { nome: "Danilo F de Carvalho", naipe: "", presente: false },
    { nome: "Elma Carita Araujo Soares", naipe: "", presente: false },
    { nome: "Emerson Vaz Lettry", naipe: "", presente: false },
    { nome: "Fernanda Salgado Carlos", naipe: "", presente: false },
    { nome: "Ione Marlen C de S Anjos", naipe: "", presente: false },
    { nome: "Ivana Leal Silva Raisky", naipe: "", presente: false },
    { nome: "Jacira Pereira Cardoso Souza", naipe: "", presente: false },
    { nome: "Janet de Castro", naipe: "", presente: false },
    { nome: "Jeciene Teles de Fraga de Deus", naipe: "", presente: false },
    { nome: "Jose Cornelio da Silva", naipe: "", presente: false },
    { nome: "Julie Delfino Penna de Paiva", naipe: "", presente: false },
    { nome: "Kadu Santana", naipe: "", presente: false },
    { nome: "Leda Maria Pereira Alves", naipe: "", presente: false },
    { nome: "Leticia Fernandes Coelho Lemes", naipe: "", presente: false },
    { nome: "Livia Ribeiro Galvao", naipe: "", presente: false },
    { nome: "Lorena Ostrowski Justino", naipe: "", presente: false },
    { nome: "Lorena Silva Pereira", naipe: "", presente: false },
    { nome: "Lucas Daichoum", naipe: "", presente: false },
    { nome: "Lucas Rocha da Costa", naipe: "", presente: false },
    { nome: "Manilce Divina Rabelo Lopes", naipe: "", presente: false },
    { nome: "Marcio Antonio Marques", naipe: "", presente: false },
    { nome: "Maria Flavia de Faria Carvalho Oliveira", naipe: "", presente: false },
    { nome: "Marize de Souza e Silva", naipe: "", presente: false },
    { nome: "Marta Caroline Machado", naipe: "", presente: false },
    { nome: "Milton Gomes dos Santos", naipe: "", presente: false },
    { nome: "Milton Jose Peixoto", naipe: "", presente: false },
    { nome: "Monica Menezes de Moraes", naipe: "", presente: false },
    { nome: "Renata Paolucci", naipe: "", presente: false },
    { nome: "Rhana Maria Messias Barbosa", naipe: "", presente: false },
    { nome: "Rosamira Guerreiro de Oliveira Caldas", naipe: "", presente: false },
    { nome: "Sara Esmeria Correto Rocha", naipe: "", presente: false },
    { nome: "Sara Martins de Paiva", naipe: "", presente: false },
    { nome: "Sheila Delfino Penna", naipe: "", presente: false },
    { nome: "Sonia Braga", naipe: "", presente: false },
    { nome: "Sonia Franca Silva", naipe: "", presente: false },
    { nome: "Tania Maria Andrade Martins Gontijo", naipe: "", presente: false },
    { nome: "Terezinha Fernandes da Rocha Costa", naipe: "", presente: false },
    { nome: "Thiago Rocha Costa", naipe: "", presente: false },
    { nome: "Valdenice de Assis Marinho", naipe: "", presente: false },
    { nome: "Vanyr Rodrigues Lemes", naipe: "", presente: false },
    { nome: "Vitor Cezar Martins", naipe: "", presente: false },
    { nome: "Zenobia Coca", naipe: "", presente: false }
  ]);

  const [novoNome, setNovoNome] = useState("");

  const [dataEnsaio, setDataEnsaio] = useState("");
  const [dataApresentacao, setDataApresentacao] = useState("");
  const [dataCenaculo, setDataCenaculo] = useState("");

  useEffect(() => {
    const dados = localStorage.getItem("coristas");
    const datas = localStorage.getItem("datas");

    if (dados) setCoristas(JSON.parse(dados));

    if (datas) {
      const d = JSON.parse(datas);
      setDataEnsaio(d.ensaio || "");
      setDataApresentacao(d.apresentacao || "");
      setDataCenaculo(d.cenaculo || "");
    }
  }, []);

  useEffect(() => {
  localStorage.setItem("coristas", JSON.stringify(coristas));

  localStorage.setItem("datas", JSON.stringify({
    ensaio: dataEnsaio,
    apresentacao: dataApresentacao,
    cenaculo: dataCenaculo
  }));

}, [coristas, dataEnsaio, dataApresentacao, dataCenaculo]);

  const adicionarCorista = () => {
    if (!novoNome) return;

    setCoristas([
      ...coristas,
      { nome: novoNome, naipe: "", presente: false }
    ]);

    setNovoNome("");
  };

  const removerCorista = (index) => {
    const lista = coristas.filter((_, i) => i !== index);
    setCoristas(lista);
  };
const alterarNaipe = (i, naipe) => {
  const lista = [...coristas];
  lista[i].naipe = naipe;
  setCoristas(lista);
};
  

  const marcarPresenca = (i) => {
    const lista = [...coristas];
    lista[i].presente = !lista[i].presente;
    setCoristas(lista);
  };
const soprano = coristas.filter(c => c.naipe === "Soprano");
const contralto = coristas.filter(c => c.naipe === "Contralto");
const tenor = coristas.filter(c => c.naipe === "Tenor");
const baixo = coristas.filter(c => c.naipe === "Baixo");
  return (
    <div style={{ padding: 20, maxWidth: 700, margin: "auto" }}>
      <h2 style={{ textAlign: "center" }}>🎼 Chamada do Coral</h2>

      <div>
        <label>📅 Ensaio:</label>
        <input type="date" value={dataEnsaio} onChange={(e) => setDataEnsaio(e.target.value)} />
      </div>

      <div>
        <label>🎤 Apresentação:</label>
        <input type="date" value={dataApresentacao} onChange={(e) => setDataApresentacao(e.target.value)} />
      </div>

      <div>
        <label>🙏 Cenáculo:</label>
        <input type="date" value={dataCenaculo} onChange={(e) => setDataCenaculo(e.target.value)} />
      </div>

      <hr />

      <div style={{ display: "flex", gap: 10 }}>
        <input
          type="text"
          placeholder="Nome do corista"
          value={novoNome}
          onChange={(e) => setNovoNome(e.target.value)}
          style={{ flex: 1 }}
        />
        <button onClick={adicionarCorista}>➕</button>
      </div>

      <h3>Lista</h3>

      {coristas.map((c, i) => (
        <div key={i} style={{ display: "flex", gap: 10, marginBottom: 5 }}>
          <span style={{ flex: 1 }}>{c.nome}</span>

          <select value={c.naipe} onChange={(e) => alterarNaipe(i, e.target.value)}>
            <option value="">Naipe</option>
            <option>Soprano</option>
            <option>Contralto</option>
            <option>Tenor</option>
            <option>Baixo</option>
          </select>

          <button onClick={() => marcarPresenca(i)}>
            {c.presente ? "✅" : "⬜"}
          </button>

          <button onClick={() => removerCorista(i)}>❌</button>
        </div>
      ))}

      <button onClick={() => window.print()}>
  📄 Imprimir Lista Oficial
</button>
      <div id="area-impressao" style={{ display: "none" }}>
  <h2>🎼 Coral</h2>

  <p>Ensaio: {dataEnsaio}</p>
  <p>Apresentação: {dataApresentacao}</p>
  <p>Cenáculo: {dataCenaculo}</p>

  <h3>Soprano</h3>
  {soprano.map((c, i) => <div key={i}>{c.nome}</div>)}

  <h3>Contralto</h3>
  {contralto.map((c, i) => <div key={i}>{c.nome}</div>)}

  <h3>Tenor</h3>
  {tenor.map((c, i) => <div key={i}>{c.nome}</div>)}

  <h3>Baixo</h3>
  {baixo.map((c, i) => <div key={i}>{c.nome}</div>)}
</div>
    </div>
  );
}

export default App;