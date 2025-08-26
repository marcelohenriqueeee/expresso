import Logo from "../../assets/images/logo.png";
import Pesquisa from "../../assets/icons/pesquisa.png";
import Carrinho from "../../assets/icons/carrinho.png";
import Estrelas from "../../assets/icons/estrelas.png";
import Cafe1 from "../../assets/images/cafe1.jpg";
import { Link } from "react-router-dom";

function PageCafe1() {
  return (
    <>
      <div id="head">
        <section>
          <img src={Logo} alt="logo" id="logo" height="30px" />

          <nav id="nav">
            <Link to={"/home"} className="nav-links">
              Home
            </Link>
            <Link to={"/cardapio"} className="nav-links">
              Cardápio
            </Link>
            <Link to={""} className="nav-links">
              Agendar
            </Link>
            <Link to={""} className="nav-links">
              Avaliações
            </Link>
            <Link to={""} className="nav-links">
              Contato
            </Link>
          </nav>

          <div id="icons">
            <Link>
              {" "}
              <img src={Pesquisa} alt="icon" className="nav-icons" />
            </Link>
            <Link>
              <img
                src={Carrinho}
                alt="icon"
                id="carrinho"
                className="nav-icons"
              />
            </Link>
          </div>
        </section>
      </div>

      <div className="page-venda">
        <div className="page-venda-left">
          <img src={Cafe1} alt="cafe" />
        </div>
        <div className="page-venda-right">
          <h2>Capuccino Cremoso</h2>
          <div className="caminho">
            <p>
              {" "}
              <Link to={"/home"}>Home</Link> &gt;{" "}
              <Link to={"/cardapio"}>Cardápio</Link> &gt;{" "}
              <Link to={"/Capuccino Cremoso"}>Capuccino Cremoso</Link>
            </p>
          </div>

          <div className="estrela">
            <img src={Estrelas} alt="avaliacao" />
          </div>
          <div className="precos">
            <p className="preco-antigo">
              <s>R$9,00</s>
            </p>
            <p className="novo-preco">R$6,00</p>
          </div>

          <form action="" className="form-pedido">
            <label htmlFor="">
              Quatidade <br />
              <input type="number" />
            </label>
            <label htmlFor="">
              Forma de pagamento <br />
              <select name="" id="">
                <option value="">Pix</option>
                <option value="">Cartão</option>
              </select>
            </label>

            <button className="btn-fazer-pedido">Fazer pedido</button>
          </form>
        </div>
      </div>

      <div className="page-vendas-avaliacoes">
        <h1>Avaliações</h1>
        <div className="content-page-vendas-avaliacoes">
          <div className="avaliacao">
            <p className="avaliacao-nome">Marcelo Henrique</p>
            <img className="avaliacao-estrela" src={Estrelas} alt="" />
            <p className="avaliacao-descricao">
              Delicioso! Cremoso na medida certa, sabor incrível e aroma que
              conquista.
            </p>
          </div>
        </div>

        <div className="content-page-vendas-avaliacoes">
          <div className="avaliacao">
            <p className="avaliacao-nome">Soraia Ramos</p>
            <img className="avaliacao-estrela" src={Estrelas} alt="" />
            <p className="avaliacao-descricao">
              Simplesmente perfeito! Cremoso, sabor marcante e chegou quentinho.
              Melhor capuccino que já provei.
            </p>
          </div>
        </div>

        <div className="content-page-vendas-avaliacoes">
          <div className="avaliacao">
            <p className="avaliacao-nome">Arthur</p>
            <img className="avaliacao-estrela" src={Estrelas} alt="" />
            <p className="avaliacao-descricao">
              Aroma irresistível, textura aveludada e sabor equilibrado. Virou
              meu café favorito do dia.
            </p>
          </div>
        </div>

        <div className="content-page-vendas-avaliacoes">
          <div className="avaliacao">
            <p className="avaliacao-nome">Cristina</p>
            <img className="avaliacao-estrela" src={Estrelas} alt="" />
            <p className="avaliacao-descricao">
              Cremoso e delicioso, parece feito na cafeteria. Uma verdadeira
              experiência para o paladar.
            </p>
          </div>
        </div>

        <div className="content-page-vendas-avaliacoes">
          <div className="avaliacao">
            <p className="avaliacao-nome">Mateus R</p>
            <img className="avaliacao-estrela" src={Estrelas} alt="" />
            <p className="avaliacao-descricao">
              Sabor intenso, cremosidade impecável e aroma que enche a casa.
              Recomendo de olhos fechados!
            </p>
          </div>
        </div>

        <div className="content-page-vendas-avaliacoes">
          <div className="avaliacao">
            <p className="avaliacao-nome">Maria</p>
            <img className="avaliacao-estrela" src={Estrelas} alt="" />
            <p className="avaliacao-descricao">
              Perfeito para dias frios! Quentinho, encorpado e com espuma
              incrível. Experiência maravilhosa.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default PageCafe1;
