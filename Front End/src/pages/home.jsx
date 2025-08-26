import { Link } from "react-router-dom";
import Logo from "../assets/images/logo.png";
import Pesquisa from "../assets/icons/pesquisa.png";
import Carrinho from "../assets/icons/carrinho.png";
import Cafe1 from "../assets/images/cafe1.jpg";
import Cafe2 from "../assets/images/cafe2.jpg";
import Cafe3 from "../assets/images/cafe3.jpg";
import Cafe4 from "../assets/images/cafe4.jpg";
import Cafe5 from "../assets/images/cafe5.jpg";
import Cafe6 from "../assets/images/cafe6.jpg";
import Cafe7 from "../assets/images/cafe7.jpg";
import Cafe8 from "../assets/images/cafe8.jpg";
import Cafe9 from "../assets/images/cafe9.jpg";

function Home() {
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

      <div className="home">
        <div className="content"></div>
      </div>

      <div className="cardapio">
        <section>
          <div className="content-cardapio">
            <h3>Mais vendidos</h3>

            <div className="xicaras">
              <img src={Cafe1} alt="cafe" width="230px" />
              <p>Capuccino Cremoso</p>
              <p>
                <s>R$ 9,00</s>
              </p>
              <p>R$ 6,00</p>
              <Link to={"/Capuccino Cremoso"}>
                <button className="btn-pedir">PEDIR</button>
              </Link>
            </div>

            <div className="xicaras">
              <img src={Cafe2} alt="cafe" width="230px" />
              <p>Clássico Espresso</p>
              <p>
                <s>R$ 7,00</s>
              </p>
              <p>R$ 5,00</p>
              <Link to={""}>
                <button className="btn-pedir" to={""}>
                  PEDIR
                </button>
              </Link>
            </div>

            <div className="xicaras">
              <img src={Cafe3} alt="cafe" width="230px" />
              <p>Mocha Chocolate</p>
              <p>
                <s>R$ 5,00</s>
              </p>
              <p>R$ 3,00</p>
              <Link to={""}>
                <button className="btn-pedir" to={""}>
                  PEDIR
                </button>
              </Link>
            </div>

            <div className="xicaras">
              <img src={Cafe4} alt="cafe" width="230px" />
              <p>Baunilha Suave</p>
              <p>
                <s>R$ 6,00</s>
              </p>
              <p>R$ 4,50</p>
              <Link to={""}>
                <button className="btn-pedir" to={""}>
                  PEDIR
                </button>
              </Link>
            </div>

            <div className="xicaras">
              <img src={Cafe5} alt="cafe" width="230px" />
              <p>Caramelo Intenso</p>
              <p>
                <s>R$ 7,00</s>
              </p>
              <p>R$ 6,00</p>
              <Link to={""}>
                <button className="btn-pedir" to={""}>
                  PEDIR
                </button>
              </Link>
            </div>

            <div className="xicaras">
              <img src={Cafe6} alt="cafe" width="230px" />
              <p>Canela Aromática</p>
              <p>
                <s>R$ 4,00</s>
              </p>
              <p>R$ 2,50</p>
              <Link to={""}>
                <button className="btn-pedir" to={""}>
                  PEDIR
                </button>
              </Link>
            </div>

            <div className="xicaras">
              <img src={Cafe7} alt="cafe" width="230px" />
              <p>Canela Aromática</p>
              <p>
                <s>R$ 4,00</s>
              </p>
              <p>R$ 2,50</p>
              <Link to={""}>
                <button className="btn-pedir" to={""}>
                  PEDIR
                </button>
              </Link>
            </div>

            <div className="xicaras">
              <img src={Cafe8} alt="cafe" width="230px" />
              <p>Canela Aromática</p>
              <p>
                <s>R$ 4,00</s>
              </p>
              <p>R$ 2,50</p>
              <Link to={""}>
                <button className="btn-pedir" to={""}>
                  PEDIR
                </button>
              </Link>
            </div>
          </div>

          <Link to={"/cardapio"} className="link-ver-mais">
            Ver mais
          </Link>
        </section>
      </div>

      <div className="agendar">
        <section>
          <div className="content-agendar">
            <h3>Venha Nos Visitar</h3>
            <p>Reserve sua mesa e tenha seu lugar garantido em nossa casa</p>
            <div className="agenda">
              <form action="" className="form-agenda">
                <label htmlFor="">
                  Nome <br />
                  <input type="text" required placeholder="*" />
                </label>

                <label htmlFor="">
                  Horário <br />
                  <input type="text" required placeholder="*" />
                </label>

                <label htmlFor="">
                  Telefone <br />
                  <input type="tel" required placeholder="*" />
                </label>
                <label htmlFor="">
                  N°Mesa <br />
                  <select name="" id="">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5</option>
                    <option>6</option>
                    <option>7</option>
                    <option>8</option>
                    <option>9</option>
                    <option>10</option>
                    <option>11</option>
                  </select>
                </label>

                <button type="submit" className="btn-reserva">
                  Fazer reserva
                </button>
              </form>
            </div>
          </div>

          <div className="avaliacoes">
            <div className="content-avaliacoes">
              <h3>O que estão falando sobre nós</h3>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;
