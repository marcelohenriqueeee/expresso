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

function Cardapio() {
  return (
    <>
      <div id="head">
        <section>
          <img src={Logo} alt="logo" id="logo" width="150px" />

          <nav id="nav">
            <Link to={"/home"} className="nav-links">
              Home
            </Link>
            <Link to={""} className="nav-links">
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
              <img src={Carrinho} alt="icon" className="nav-icons" />
            </Link>
          </div>
        </section>
      </div>

      <div className="cardapio-page">
        <section>
          <div className="content-cardapio">
            <h3>Cardápio</h3>

            <div className="xicaras">
              <img src={Cafe1} alt="cafe" width="230px" />
              <p>Capuccino Cremoso</p>
              <p>
                <s>R$ 9,00</s>
              </p>
              <p>R$ 6,00</p>
              <Link to={"/Capuccino Cremoso"}>
                <button className="btn-pedir" to={""}>
                  PEDIR
                </button>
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
        </section>
      </div>
    </>
  );
}

export default Cardapio;
